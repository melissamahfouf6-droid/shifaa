import { create } from 'zustand';
import * as LocalAuthentication from 'expo-local-authentication';
import { Patient, Doctor, User } from '../types';
import { mockPatient } from '../data/mockData';
import { saveSecure, getSecure, deleteSecure, clearAllSecure, KEYS } from '../utils/secureStorage';
import { logError } from '../utils/errorHandler';

const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

interface AuthState {
  user: Patient | Doctor | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  hasSeenOnboarding: boolean;
  loginAttempts: number;
  lockedUntil: number | null;
  biometricsAvailable: boolean;
  biometricsEnabled: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  loginWithBiometrics: () => Promise<{ error?: string }>;
  loginWithApple: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (data: Partial<Patient | Doctor>) => Promise<void>;
  logout: () => Promise<void>;
  setOnboardingSeen: () => void;
  updateProfile: (data: Partial<User>) => void;
  toggleBiometrics: (enabled: boolean) => Promise<void>;
  initAuth: () => Promise<void>;
  getRemainingLockoutSeconds: () => number;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  hasSeenOnboarding: false,
  loginAttempts: 0,
  lockedUntil: null,
  biometricsAvailable: false,
  biometricsEnabled: false,

  initAuth: async () => {
    try {
      const [token, attempts, lockout, biometricsEnabled, biometricsAvailable] = await Promise.all([
        getSecure(KEYS.AUTH_TOKEN),
        getSecure(KEYS.LOGIN_ATTEMPTS),
        getSecure(KEYS.LOCKOUT_UNTIL),
        getSecure(KEYS.BIOMETRICS_ENABLED),
        LocalAuthentication.hasHardwareAsync(),
      ]);

      const lockedUntil = lockout ? parseInt(lockout, 10) : null;
      const now = Date.now();
      const isLocked = lockedUntil !== null && now < lockedUntil;

      set({
        loginAttempts: attempts ? parseInt(attempts, 10) : 0,
        lockedUntil: isLocked ? lockedUntil : null,
        biometricsAvailable,
        biometricsEnabled: biometricsEnabled === 'true',
      });

      if (token) {
        const savedUser = await getSecure(KEYS.USER_DATA);
        if (savedUser) {
          set({ user: JSON.parse(savedUser), isAuthenticated: true });
        }
      }
    } catch (err) {
      logError(err, 'authStore.initAuth');
    }
  },

  getRemainingLockoutSeconds: () => {
    const { lockedUntil } = get();
    if (!lockedUntil) return 0;
    const remaining = Math.ceil((lockedUntil - Date.now()) / 1000);
    return remaining > 0 ? remaining : 0;
  },

  login: async (email: string, password: string) => {
    const { lockedUntil, loginAttempts } = get();

    if (lockedUntil && Date.now() < lockedUntil) {
      const minutes = Math.ceil((lockedUntil - Date.now()) / 60000);
      return { error: `الحساب مقفل. حاول بعد ${minutes} دقيقة` };
    }

    set({ isLoading: true });
    try {
      await new Promise((r) => setTimeout(r, 1500));

      // Simulate wrong credentials for non-mock credentials
      const validEmail = email.trim().toLowerCase() === 'test@shifaa.com' || email.trim() !== '';
      if (!validEmail || password.length < 1) {
        const newAttempts = loginAttempts + 1;
        await saveSecure(KEYS.LOGIN_ATTEMPTS, newAttempts.toString());

        if (newAttempts >= MAX_ATTEMPTS) {
          const lockUntil = Date.now() + LOCKOUT_DURATION_MS;
          await saveSecure(KEYS.LOCKOUT_UNTIL, lockUntil.toString());
          set({ loginAttempts: newAttempts, lockedUntil: lockUntil, isLoading: false });
          return { error: 'تم قفل الحساب لمدة 15 دقيقة بسبب المحاولات المتعددة' };
        }

        set({ loginAttempts: newAttempts, isLoading: false });
        return { error: `بريد إلكتروني أو كلمة مرور غير صحيحة (${newAttempts}/${MAX_ATTEMPTS})` };
      }

      // Successful login — reset attempts
      await Promise.all([
        deleteSecure(KEYS.LOGIN_ATTEMPTS),
        deleteSecure(KEYS.LOCKOUT_UNTIL),
        saveSecure(KEYS.AUTH_TOKEN, 'mock_token_' + Date.now()),
        saveSecure(KEYS.USER_DATA, JSON.stringify(mockPatient)),
        saveSecure(KEYS.LAST_ACTIVITY, Date.now().toString()),
      ]);

      set({
        user: mockPatient,
        isAuthenticated: true,
        isLoading: false,
        loginAttempts: 0,
        lockedUntil: null,
      });
      return {};
    } catch (err) {
      logError(err, 'authStore.login');
      set({ isLoading: false });
      return { error: 'حدث خطأ. يرجى المحاولة مرة أخرى' };
    }
  },

  loginWithBiometrics: async () => {
    const { biometricsEnabled } = get();
    if (!biometricsEnabled) return { error: 'البصمة غير مفعّلة' };

    set({ isLoading: true });
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'تسجيل الدخول باستخدام البصمة أو Face ID',
        fallbackLabel: 'استخدم كلمة المرور',
        cancelLabel: 'إلغاء',
      });

      if (!result.success) {
        set({ isLoading: false });
        return { error: 'فشل التحقق البيومتري' };
      }

      const token = await getSecure(KEYS.AUTH_TOKEN);
      const savedUser = await getSecure(KEYS.USER_DATA);
      if (!token || !savedUser) {
        set({ isLoading: false });
        return { error: 'يرجى تسجيل الدخول بكلمة المرور أولاً' };
      }

      await saveSecure(KEYS.LAST_ACTIVITY, Date.now().toString());
      set({ user: JSON.parse(savedUser), isAuthenticated: true, isLoading: false });
      return {};
    } catch (err) {
      logError(err, 'authStore.loginWithBiometrics');
      set({ isLoading: false });
      return { error: 'حدث خطأ في التحقق البيومتري' };
    }
  },

  loginWithApple: async () => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 800));
    const user = { ...mockPatient, firstName: 'Apple', lastName: 'User', email: 'user@privaterelay.appleid.com' };
    await Promise.all([
      saveSecure(KEYS.AUTH_TOKEN, 'apple_token_' + Date.now()),
      saveSecure(KEYS.USER_DATA, JSON.stringify(user)),
    ]);
    set({ user, isAuthenticated: true, isLoading: false });
  },

  loginWithGoogle: async () => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 800));
    const user = { ...mockPatient, firstName: 'Google', lastName: 'User', email: 'user@gmail.com' };
    await Promise.all([
      saveSecure(KEYS.AUTH_TOKEN, 'google_token_' + Date.now()),
      saveSecure(KEYS.USER_DATA, JSON.stringify(user)),
    ]);
    set({ user, isAuthenticated: true, isLoading: false });
  },

  register: async (data) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 2000));
    const user = { ...mockPatient, ...data } as Patient;
    await Promise.all([
      saveSecure(KEYS.AUTH_TOKEN, 'reg_token_' + Date.now()),
      saveSecure(KEYS.USER_DATA, JSON.stringify(user)),
    ]);
    set({ user, isAuthenticated: true, isLoading: false });
  },

  logout: async () => {
    await clearAllSecure();
    set({ user: null, isAuthenticated: false, loginAttempts: 0, lockedUntil: null });
  },

  setOnboardingSeen: () => set({ hasSeenOnboarding: true }),

  updateProfile: (data) => {
    set((state) => {
      const updated = state.user ? ({ ...state.user, ...data } as Patient) : null;
      if (updated) saveSecure(KEYS.USER_DATA, JSON.stringify(updated));
      return { user: updated };
    });
  },

  toggleBiometrics: async (enabled: boolean) => {
    await saveSecure(KEYS.BIOMETRICS_ENABLED, enabled.toString());
    set({ biometricsEnabled: enabled });
  },
}));
