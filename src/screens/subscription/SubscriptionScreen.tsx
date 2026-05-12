import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Alert, Animated, Platform, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { useSubscriptionStore, PLANS, PREMIUM_FEATURES, FREE_FEATURES, PlanId } from '../../store/subscriptionStore';
import { haptics } from '../../hooks/useHaptics';
import { analytics } from '../../hooks/useAnalytics';

const PAYMENT_METHODS = [
  { id: 'tap', label: 'tap Payments', desc: 'بطاقات Visa / Mastercard', icon: 'card-outline', color: '#1B4FD8' },
  { id: 'knet', label: 'KNET', desc: 'بطاقات السحب الآلي الكويتية', icon: 'card', color: '#00A651' },
  ...(Platform.OS === 'ios' ? [{ id: 'apple', label: 'Apple Pay', desc: 'Touch ID أو Face ID', icon: 'logo-apple', color: '#000000' }] : []),
  { id: 'google', label: 'Google Pay', desc: 'الدفع السريع من Google', icon: 'logo-google', color: '#4285F4' },
];

export const SubscriptionScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { planId, isPremium, subscribe, isLoading } = useSubscriptionStore();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('annual');
  const [selectedPayment, setSelectedPayment] = useState('tap');
  const slideAnim = useRef(new Animated.Value(0)).current;
  const toggleAnim = useRef(new Animated.Value(billingPeriod === 'annual' ? 1 : 0)).current;

  useEffect(() => {
    analytics.screen('SubscriptionScreen');
    analytics.upgradeViewed('profile_menu');
    Animated.timing(slideAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const toggleBilling = (period: 'monthly' | 'annual') => {
    haptics.select();
    setBillingPeriod(period);
    Animated.spring(toggleAnim, {
      toValue: period === 'annual' ? 1 : 0,
      useNativeDriver: false,
      speed: 25,
      bounciness: 4,
    }).start();
  };

  const selectedPlan: PlanId = billingPeriod === 'annual' ? 'premium_annual' : 'premium_monthly';
  const plan = PLANS[selectedPlan];
  const isCurrentPlan = planId === selectedPlan && isPremium();

  const handleSubscribe = async () => {
    if (isCurrentPlan) return;
    haptics.medium();

    Alert.alert(
      'تأكيد الاشتراك',
      `ستُحاسَب بـ ${plan.priceKWD} د.ك ${billingPeriod === 'annual' ? 'سنوياً' : 'شهرياً'} عبر ${PAYMENT_METHODS.find(m => m.id === selectedPayment)?.label}`,
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'اشترك الآن',
          onPress: async () => {
            const result = await subscribe(selectedPlan);
            if (result.success) {
              haptics.success();
              analytics.upgradeCompleted(selectedPlan, plan.priceKWD);
              Alert.alert('🎉 تهانينا!', 'أصبحت عضواً Premium في شفاء!', [
                { text: 'ابدأ الاستخدام', onPress: () => navigation.goBack() },
              ]);
            } else {
              haptics.error();
              Alert.alert('خطأ في الدفع', result.error ?? 'حاول مرة أخرى');
            }
          },
        },
      ]
    );
  };

  const toggleLeft = toggleAnim.interpolate({ inputRange: [0, 1], outputRange: [4, '50%' as any] });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient
        colors={['#1E3A5F', '#0284C7', '#0EA5E9']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 8 }]}
      >
        <View style={styles.headerDeco1} />
        <View style={styles.headerDeco2} />

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="close" size={22} color={Colors.white} />
        </TouchableOpacity>

        <View style={styles.crownContainer}>
          <View style={styles.crownCircle}>
            <Ionicons name="star" size={32} color="#F59E0B" />
          </View>
        </View>
        <Text style={styles.headerTitle}>شفاء Premium</Text>
        <Text style={styles.headerSubtitle}>رعاية صحية لا حدود لها</Text>

        {/* Billing toggle */}
        <View style={styles.toggleContainer}>
          <View style={styles.toggle}>
            <Animated.View style={[styles.toggleThumb, { left: toggleLeft }]} />
            <TouchableOpacity style={styles.toggleOption} onPress={() => toggleBilling('monthly')}>
              <Text style={[styles.toggleText, billingPeriod === 'monthly' && styles.toggleTextActive]}>
                شهري
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toggleOption} onPress={() => toggleBilling('annual')}>
              <Text style={[styles.toggleText, billingPeriod === 'annual' && styles.toggleTextActive]}>
                سنوي
              </Text>
              <View style={styles.savingBadge}>
                <Text style={styles.savingText}>وفّر 17%</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 24 }]}
      >
        {/* Price display */}
        <View style={styles.priceCard}>
          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.priceGradient}
          >
            <View style={styles.priceDeco} />
            <View style={styles.priceContent}>
              <Text style={styles.priceAmount}>{plan.priceKWD}</Text>
              <View style={styles.priceMeta}>
                <Text style={styles.priceCurrency}>د.ك</Text>
                <Text style={styles.pricePeriod}>/{billingPeriod === 'annual' ? 'سنة' : 'شهر'}</Text>
              </View>
            </View>
            {billingPeriod === 'annual' && (
              <Text style={styles.priceEquiv}>
                ما يعادل 2.08 د.ك / شهر
              </Text>
            )}
          </LinearGradient>
        </View>

        {/* Plan comparison */}
        <Text style={styles.sectionTitle}>ما الذي تحصل عليه؟</Text>

        {/* Premium features */}
        <View style={styles.featuresCard}>
          <LinearGradient colors={['#F59E0B18', '#D9770608']} style={styles.featuresHeader}>
            <Ionicons name="star" size={16} color="#D97706" />
            <Text style={styles.featuresHeaderText}>Premium — كل شيء</Text>
          </LinearGradient>
          {PREMIUM_FEATURES.map((f, i) => (
            <View key={i} style={[styles.featureRow, i < PREMIUM_FEATURES.length - 1 && styles.featureDivider]}>
              <View style={styles.featureIconBox}>
                <Ionicons name={f.icon as any} size={18} color="#D97706" />
              </View>
              <Text style={styles.featureLabel}>{f.labelAr}</Text>
              <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
            </View>
          ))}
        </View>

        {/* Free features */}
        <View style={[styles.featuresCard, styles.freeCard]}>
          <View style={styles.featuresHeader}>
            <Ionicons name="person-outline" size={16} color={Colors.textSecondary} />
            <Text style={[styles.featuresHeaderText, { color: Colors.textSecondary }]}>مجاني — محدود</Text>
          </View>
          {FREE_FEATURES.map((f, i) => (
            <View key={i} style={[styles.featureRow, i < FREE_FEATURES.length - 1 && styles.featureDivider]}>
              <View style={[styles.featureIconBox, styles.freeIconBox]}>
                <Ionicons name={f.icon as any} size={18} color={Colors.textMuted} />
              </View>
              <Text style={[styles.featureLabel, { color: Colors.textSecondary }]}>{f.labelAr}</Text>
              <Ionicons name="remove-circle-outline" size={20} color={Colors.textMuted} />
            </View>
          ))}
        </View>

        {/* Payment methods */}
        <Text style={styles.sectionTitle}>طريقة الدفع</Text>
        <View style={styles.paymentGrid}>
          {PAYMENT_METHODS.map(method => (
            <TouchableOpacity
              key={method.id}
              style={[styles.paymentCard, selectedPayment === method.id && styles.paymentCardSelected]}
              onPress={() => { haptics.select(); setSelectedPayment(method.id); }}
              activeOpacity={0.8}
            >
              <View style={[styles.paymentIcon, { backgroundColor: method.color + '18' }]}>
                <Ionicons name={method.icon as any} size={20} color={method.color} />
              </View>
              <Text style={styles.paymentLabel}>{method.label}</Text>
              <Text style={styles.paymentDesc} numberOfLines={1}>{method.desc}</Text>
              {selectedPayment === method.id && (
                <View style={styles.paymentCheck}>
                  <Ionicons name="checkmark" size={12} color="#fff" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Doctor commission info */}
        <View style={styles.doctorInfo}>
          <Ionicons name="information-circle-outline" size={18} color={Colors.primary} />
          <Text style={styles.doctorInfoText}>
            الأطباء: عمولة 15% على رسوم الاستشارة • 50 د.ك/شهر اشتراك ثابت
          </Text>
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={[styles.subscribeBtn, isCurrentPlan && styles.subscribeBtnDisabled]}
          onPress={handleSubscribe}
          disabled={isLoading || isCurrentPlan}
          activeOpacity={0.88}
        >
          <LinearGradient
            colors={isCurrentPlan ? ['#94A3B8', '#94A3B8'] : ['#F59E0B', '#D97706']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.subscribeBtnGradient}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.subscribeBtnText}>
                {isCurrentPlan ? '✓ أنت مشترك بالفعل' : `اشترك الآن · ${plan.priceKWD} د.ك`}
              </Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.freeLink} onPress={() => navigation.goBack()}>
          <Text style={styles.freeLinkText}>المتابعة بالحساب المجاني</Text>
        </TouchableOpacity>

        <Text style={styles.legalText}>
          يمكنك إلغاء اشتراكك في أي وقت. تُجدَّد الاشتراكات تلقائياً. الأسعار بالدينار الكويتي (KWD) شاملة الضرائب.
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
    overflow: 'hidden',
  },
  headerDeco1: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.06)', top: -60, right: -50,
  },
  headerDeco2: {
    position: 'absolute', width: 130, height: 130, borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.04)', bottom: -30, left: 20,
  },
  backBtn: {
    position: 'absolute', top: 0, left: Spacing.xl,
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  crownContainer: { marginTop: Spacing.sm, marginBottom: Spacing.md },
  crownCircle: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: 'rgba(245,158,11,0.2)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'rgba(245,158,11,0.4)',
  },
  headerTitle: { ...Typography.h2, color: Colors.white, marginBottom: 4 },
  headerSubtitle: { ...Typography.body, color: 'rgba(255,255,255,0.75)', marginBottom: Spacing.lg },
  toggleContainer: { width: '100%' },
  toggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: BorderRadius.full,
    padding: 4,
    position: 'relative',
    height: 44,
  },
  toggleThumb: {
    position: 'absolute',
    width: '48%', height: 36, top: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  toggleOption: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 6, zIndex: 1,
  },
  toggleText: { ...Typography.label, color: 'rgba(255,255,255,0.6)' },
  toggleTextActive: { color: Colors.white },
  savingBadge: {
    backgroundColor: '#F59E0B', borderRadius: 10,
    paddingHorizontal: 6, paddingVertical: 2,
  },
  savingText: { fontSize: 9, fontFamily: 'Tajawal_700Bold', color: '#fff' },

  scroll: { padding: Spacing.xl, gap: Spacing.xl },
  priceCard: { borderRadius: BorderRadius.xl, overflow: 'hidden', ...Shadows.primary },
  priceGradient: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  priceDeco: {
    position: 'absolute', width: 150, height: 150, borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.1)', top: -50, right: -30,
  },
  priceContent: { flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  priceAmount: { fontSize: 56, fontFamily: 'Tajawal_800ExtraBold', color: '#fff', lineHeight: 64 },
  priceMeta: { paddingBottom: 8 },
  priceCurrency: { ...Typography.h4, color: '#fff' },
  pricePeriod: { ...Typography.body, color: 'rgba(255,255,255,0.8)' },
  priceEquiv: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.75)', marginTop: 4 },

  sectionTitle: { ...Typography.h5, color: Colors.textPrimary },
  featuresCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadows.medium,
  },
  freeCard: { backgroundColor: Colors.backgroundAlt },
  featuresHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    padding: Spacing.base,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  featuresHeaderText: { ...Typography.label, color: '#D97706' },
  featureRow: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
  },
  featureDivider: { borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  featureIconBox: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: '#FEF3C7',
    alignItems: 'center', justifyContent: 'center',
  },
  freeIconBox: { backgroundColor: Colors.borderLight },
  featureLabel: { ...Typography.body, color: Colors.textPrimary, flex: 1 },

  paymentGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md,
  },
  paymentCard: {
    width: '47%',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.base,
    ...Shadows.small,
    borderWidth: 1.5, borderColor: Colors.borderLight,
    position: 'relative',
    gap: 4,
  },
  paymentCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  paymentIcon: {
    width: 40, height: 40, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  paymentLabel: { ...Typography.label, color: Colors.textPrimary },
  paymentDesc: { ...Typography.caption, color: Colors.textSecondary },
  paymentCheck: {
    position: 'absolute', top: 8, left: 8,
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },

  doctorInfo: {
    flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start',
    backgroundColor: Colors.primaryLight, borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  doctorInfoText: { ...Typography.bodySmall, color: Colors.primaryDark, flex: 1, lineHeight: 20 },

  subscribeBtn: { borderRadius: BorderRadius.lg, overflow: 'hidden', ...Shadows.primary },
  subscribeBtnDisabled: { ...Shadows.small },
  subscribeBtnGradient: {
    paddingVertical: 16,
    alignItems: 'center', justifyContent: 'center',
  },
  subscribeBtnText: { ...Typography.button, color: '#fff', fontSize: 17 },

  freeLink: { alignItems: 'center', paddingVertical: Spacing.sm },
  freeLinkText: { ...Typography.body, color: Colors.textSecondary },

  legalText: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
