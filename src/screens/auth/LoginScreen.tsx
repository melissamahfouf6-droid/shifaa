import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { makeRedirectUri } from 'expo-auth-session';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { ShifaaLogo } from '../../components/common/ShifaaLogo';
import { useAuthStore } from '../../store/authStore';
import { validateEmail, validatePassword } from '../../utils/validation';

WebBrowser.maybeCompleteAuthSession();

interface Props {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
}

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [appleLoading, setAppleLoading] = useState(false);
  const [lockoutSeconds, setLockoutSeconds] = useState(0);

  const {
    login,
    loginWithBiometrics,
    loginWithApple,
    loginWithGoogle,
    isLoading,
    lockedUntil,
    biometricsEnabled,
    biometricsAvailable,
    getRemainingLockoutSeconds,
    loginAttempts,
  } = useAuthStore();

  // Countdown timer for lockout
  useEffect(() => {
    if (!lockedUntil) { setLockoutSeconds(0); return; }
    const tick = () => setLockoutSeconds(getRemainingLockoutSeconds());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [lockedUntil]);

  const [googleRequest, , promptGoogleAsync] = Google.useAuthRequest({
    clientId: 'YOUR_GOOGLE_WEB_CLIENT_ID.apps.googleusercontent.com',
    iosClientId: 'YOUR_GOOGLE_IOS_CLIENT_ID.apps.googleusercontent.com',
    redirectUri: makeRedirectUri({ scheme: 'shifaa' }),
  });

  const validate = () => {
    const e: typeof errors = {};
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    if (emailErr) e.email = emailErr;
    if (passwordErr) e.password = passwordErr;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    const result = await login(email, password);
    if (result.error) setErrors({ general: result.error });
  };

  const handleBiometrics = async () => {
    const result = await loginWithBiometrics();
    if (result.error) Alert.alert('تنبيه', result.error);
  };

  const handleApple = async () => {
    try {
      setAppleLoading(true);
      await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      await loginWithApple();
    } catch (e: any) {
      if (e.code !== 'ERR_REQUEST_CANCELED') {
        Alert.alert('فشل تسجيل الدخول بـ Apple');
      }
    } finally {
      setAppleLoading(false);
    }
  };

  const handleGoogle = async () => {
    const result = await promptGoogleAsync();
    if (result?.type === 'success') {
      await loginWithGoogle();
    } else if (result?.type === 'error') {
      Alert.alert('فشل تسجيل الدخول بـ Google');
    }
  };

  const isLocked = lockoutSeconds > 0;
  const lockoutMinutes = Math.floor(lockoutSeconds / 60);
  const lockoutSecs = lockoutSeconds % 60;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={['#0EA5E9', '#0284C7', '#0369A1']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 8 }]}
      >
        <View style={styles.headerCircle1} />
        <View style={styles.headerCircle2} />
        <ShifaaLogo size="large" variant="light" showText style={styles.logo} />
        <Text style={styles.headerTitle}>مرحباً بعودتك</Text>
        <Text style={styles.headerSubtitle}>سجّل الدخول إلى حسابك</Text>
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 24 }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formCard}>

            {/* Lockout warning */}
            {isLocked && (
              <View style={styles.lockoutBanner}>
                <Ionicons name="lock-closed" size={18} color="#fff" />
                <Text style={styles.lockoutText}>
                  الحساب مقفل — {lockoutMinutes}:{lockoutSecs.toString().padStart(2, '0')} دقيقة
                </Text>
              </View>
            )}

            {/* Attempt counter */}
            {!isLocked && loginAttempts > 0 && (
              <View style={styles.attemptsBanner}>
                <Ionicons name="warning-outline" size={16} color={Colors.warning} />
                <Text style={styles.attemptsText}>
                  {loginAttempts}/5 محاولات. سيتم القفل بعد {5 - loginAttempts} محاولة
                </Text>
              </View>
            )}

            {/* General error */}
            {errors.general && !isLocked && (
              <View style={styles.errorBanner}>
                <Ionicons name="alert-circle-outline" size={16} color={Colors.error} />
                <Text style={styles.errorBannerText}>{errors.general}</Text>
              </View>
            )}

            {/* Social */}
            <View style={styles.socialSection}>
              {Platform.OS === 'ios' && (
                <TouchableOpacity
                  onPress={handleApple}
                  disabled={appleLoading || isLocked}
                  activeOpacity={0.85}
                  style={[styles.appleBtn, isLocked && styles.disabledBtn]}
                >
                  {appleLoading ? (
                    <ActivityIndicator color={Colors.white} size="small" />
                  ) : (
                    <>
                      <Ionicons name="logo-apple" size={20} color={Colors.white} />
                      <Text style={styles.appleBtnText}>المتابعة بـ Apple</Text>
                    </>
                  )}
                </TouchableOpacity>
              )}

              <TouchableOpacity
                onPress={handleGoogle}
                disabled={!googleRequest || isLocked}
                activeOpacity={0.85}
                style={[styles.googleBtn, isLocked && styles.disabledBtn]}
              >
                <View style={styles.googleIconBox}>
                  <Text style={styles.googleG}>G</Text>
                </View>
                <Text style={styles.googleBtnText}>المتابعة بـ Google</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>أو سجّل الدخول بالبريد</Text>
              <View style={styles.dividerLine} />
            </View>

            <Input
              label="البريد الإلكتروني"
              value={email}
              onChangeText={(t) => { setEmail(t); setErrors((e) => ({ ...e, email: undefined, general: undefined })); }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={errors.email}
              editable={!isLocked}
              leftIcon={<Ionicons name="mail-outline" size={20} color={Colors.textSecondary} />}
            />

            <Input
              label="كلمة المرور"
              value={password}
              onChangeText={(t) => { setPassword(t); setErrors((e) => ({ ...e, password: undefined, general: undefined })); }}
              isPassword
              error={errors.password}
              editable={!isLocked}
              leftIcon={<Ionicons name="lock-closed-outline" size={20} color={Colors.textSecondary} />}
            />

            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPassword')}
              style={styles.forgotBtn}
            >
              <Text style={styles.forgotText}>نسيت كلمة المرور؟</Text>
            </TouchableOpacity>

            <Button
              title={isLocked ? `مقفل (${lockoutMinutes}:${lockoutSecs.toString().padStart(2, '0')})` : 'تسجيل الدخول'}
              onPress={handleLogin}
              loading={isLoading}
              disabled={isLocked}
            />

            {/* Biometric login */}
            {biometricsAvailable && biometricsEnabled && (
              <TouchableOpacity
                onPress={handleBiometrics}
                style={styles.biometricBtn}
                disabled={isLoading}
              >
                <Ionicons name="finger-print-outline" size={22} color={Colors.primary} />
                <Text style={styles.biometricText}>تسجيل الدخول بالبصمة / Face ID</Text>
              </TouchableOpacity>
            )}

          </View>

          <View style={styles.signupRow}>
            <Text style={styles.signupPrompt}>ليس لديك حساب؟ </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.signupLink}>إنشاء حساب</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.demoHint}>
            <Ionicons name="information-circle-outline" size={14} color={Colors.textMuted} />
            <Text style={styles.demoText}>استخدم أي بريد وكلمة مرور (6+ أحرف) للتجربة</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingBottom: 36,
    paddingHorizontal: Spacing.xl,
    position: 'relative',
    overflow: 'hidden',
  },
  headerCircle1: {
    position: 'absolute', width: 220, height: 220, borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.07)', top: -60, right: -50,
  },
  headerCircle2: {
    position: 'absolute', width: 150, height: 150, borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.05)', bottom: -40, left: 30,
  },
  logo: { marginBottom: Spacing.lg },
  headerTitle: { ...Typography.h2, color: Colors.white },
  headerSubtitle: { ...Typography.bodyLarge, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  scrollContent: { padding: Spacing.xl },
  formCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    ...Shadows.large,
    gap: 0,
  },
  lockoutBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.error, borderRadius: BorderRadius.md,
    padding: Spacing.md, marginBottom: Spacing.base,
  },
  lockoutText: { ...Typography.bodySmall, color: '#fff', flex: 1 },
  attemptsBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#FFF8E1', borderRadius: BorderRadius.md,
    padding: Spacing.sm, marginBottom: Spacing.base,
    borderWidth: 1, borderColor: '#FFE082',
  },
  attemptsText: { ...Typography.bodySmall, color: '#795548', flex: 1 },
  errorBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#FFF0F0', borderRadius: BorderRadius.md,
    padding: Spacing.sm, marginBottom: Spacing.base,
    borderWidth: 1, borderColor: '#FFCDD2',
  },
  errorBannerText: { ...Typography.bodySmall, color: Colors.error, flex: 1 },
  socialSection: { gap: Spacing.md, marginBottom: Spacing.base },
  appleBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, height: 52, borderRadius: BorderRadius.lg,
    backgroundColor: '#000000',
    ...Shadows.small,
  },
  appleBtnText: { ...Typography.button, color: Colors.white },
  googleBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 10, height: 52, borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    borderWidth: 1.5, borderColor: Colors.border,
    ...Shadows.small,
  },
  googleIconBox: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: '#4285F4',
    alignItems: 'center', justifyContent: 'center',
  },
  googleG: { fontSize: 13, fontWeight: '700', color: Colors.white },
  googleBtnText: { ...Typography.button, color: Colors.textPrimary },
  dividerRow: {
    flexDirection: 'row', alignItems: 'center',
    marginVertical: Spacing.lg, gap: Spacing.md,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.border },
  dividerText: { ...Typography.bodySmall, color: Colors.textSecondary },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: Spacing.base, marginTop: -Spacing.sm },
  forgotText: { ...Typography.label, color: Colors.primary },
  biometricBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, paddingVertical: Spacing.md, marginTop: Spacing.sm,
  },
  biometricText: { ...Typography.body, color: Colors.primary },
  disabledBtn: { opacity: 0.4 },
  signupRow: {
    flexDirection: 'row', justifyContent: 'center',
    alignItems: 'center', marginTop: Spacing.xl,
  },
  signupPrompt: { ...Typography.body, color: Colors.textSecondary },
  signupLink: { ...Typography.body, color: Colors.primary, fontWeight: '600' },
  demoHint: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 4, marginTop: Spacing.sm,
  },
  demoText: { ...Typography.bodySmall, color: Colors.textMuted, fontStyle: 'italic' },
});
