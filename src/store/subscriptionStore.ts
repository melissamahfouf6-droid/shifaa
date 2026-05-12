import { create } from 'zustand';
import { saveSecure, getSecure, KEYS } from '../utils/secureStorage';
import { logError } from '../utils/errorHandler';

export type PlanId = 'free' | 'premium_monthly' | 'premium_annual';
export type BillingPeriod = 'monthly' | 'annual';

export interface Plan {
  id: PlanId;
  labelAr: string;
  priceKWD: number;
  period: BillingPeriod | null;
  annualSaving?: number; // percentage
}

export const PLANS: Record<PlanId, Plan> = {
  free: { id: 'free', labelAr: 'مجاني', priceKWD: 0, period: null },
  premium_monthly: { id: 'premium_monthly', labelAr: 'شهري', priceKWD: 2.5, period: 'monthly' },
  premium_annual: { id: 'premium_annual', labelAr: 'سنوي', priceKWD: 25, period: 'annual', annualSaving: 17 },
};

// Features gated behind premium
export const PREMIUM_FEATURES = [
  { icon: 'calendar', labelAr: 'مواعيد غير محدودة' },
  { icon: 'star', labelAr: 'حجز أولوية مع أفضل الأطباء' },
  { icon: 'medkit', labelAr: 'تذكير الأدوية' },
  { icon: 'people', labelAr: 'حسابات العائلة (حتى 5 أفراد)' },
  { icon: 'chatbubbles', labelAr: 'المساعد الصحي بالذكاء الاصطناعي' },
  { icon: 'folder-open', labelAr: 'تخزين السجلات الطبية (غير محدود)' },
  { icon: 'analytics', labelAr: 'تقارير صحية شهرية' },
  { icon: 'shield-checkmark', labelAr: 'دعم أولوية 24/7' },
];

export const FREE_FEATURES = [
  { icon: 'calendar-outline', labelAr: '3 مواعيد شهرياً' },
  { icon: 'search-outline', labelAr: 'بحث عن أطباء' },
  { icon: 'document-text-outline', labelAr: 'سجلات طبية (5 ملفات)' },
  { icon: 'notifications-outline', labelAr: 'الإشعارات الأساسية' },
];

interface SubscriptionState {
  planId: PlanId;
  expiresAt: string | null;
  isLoading: boolean;
  isPremium: () => boolean;
  initSubscription: () => Promise<void>;
  subscribe: (planId: PlanId) => Promise<{ success: boolean; error?: string }>;
  cancelSubscription: () => Promise<void>;
}

const SUBSCRIPTION_KEY = 'shifaa_subscription';

export const useSubscriptionStore = create<SubscriptionState>((set, get) => ({
  planId: 'free',
  expiresAt: null,
  isLoading: false,

  isPremium: () => {
    const { planId, expiresAt } = get();
    if (planId === 'free') return false;
    if (!expiresAt) return false;
    return new Date(expiresAt) > new Date();
  },

  initSubscription: async () => {
    try {
      const stored = await getSecure(SUBSCRIPTION_KEY);
      if (stored) {
        const { planId, expiresAt } = JSON.parse(stored);
        set({ planId, expiresAt });
      }
    } catch (err) {
      logError(err, 'subscriptionStore.init');
    }
  },

  subscribe: async (planId: PlanId) => {
    set({ isLoading: true });
    try {
      // Simulate payment processing (replace with real gateway call)
      await new Promise((r) => setTimeout(r, 1800));

      const plan = PLANS[planId];
      const now = new Date();
      const expiresAt = plan.period === 'annual'
        ? new Date(now.setFullYear(now.getFullYear() + 1)).toISOString()
        : new Date(now.setMonth(now.getMonth() + 1)).toISOString();

      await saveSecure(SUBSCRIPTION_KEY, JSON.stringify({ planId, expiresAt }));
      set({ planId, expiresAt, isLoading: false });
      return { success: true };
    } catch (err) {
      logError(err, 'subscriptionStore.subscribe');
      set({ isLoading: false });
      return { success: false, error: 'فشلت عملية الدفع. حاول مرة أخرى.' };
    }
  },

  cancelSubscription: async () => {
    await saveSecure(SUBSCRIPTION_KEY, JSON.stringify({ planId: 'free', expiresAt: null }));
    set({ planId: 'free', expiresAt: null });
  },
}));
