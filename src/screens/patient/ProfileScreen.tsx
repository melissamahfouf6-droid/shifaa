import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTabScrollPadding } from '../../utils/layout';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { useAuthStore } from '../../store/authStore';
import { useAppointmentStore } from '../../store/appointmentStore';
import { useSubscriptionStore } from '../../store/subscriptionStore';
import { PremiumBadge } from '../../components/common/PremiumBadge';

const menuItems = [
  { id: 'subscription', icon: 'star-outline', label: 'اشتراكي', badge: null },
  { id: 'edit', icon: 'person-outline', label: 'تعديل الملف', badge: null },
  { id: 'records', icon: 'folder-open-outline', label: 'السجلات الطبية', badge: null },
  { id: 'notifications', icon: 'notifications-outline', label: 'الإشعارات', badge: '2' },
  { id: 'payments', icon: 'card-outline', label: 'طرق الدفع', badge: null },
  { id: 'language', icon: 'language-outline', label: 'اللغة', badge: null },
  { id: 'privacy', icon: 'shield-outline', label: 'الخصوصية والأمان', badge: null },
  { id: 'help', icon: 'help-circle-outline', label: 'المساعدة والدعم', badge: null },
  { id: 'about', icon: 'information-circle-outline', label: 'عن شفاء', badge: null },
];

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const tabScrollPad = useTabScrollPadding();
  const { user, logout, biometricsAvailable, biometricsEnabled, toggleBiometrics } = useAuthStore();
  const { appointments } = useAppointmentStore();
  const { isPremium, planId } = useSubscriptionStore();
  const premium = isPremium();

  const handleLogout = () => {
    Alert.alert('تسجيل الخروج', 'هل أنت متأكد أنك تريد تسجيل الخروج؟', [
      { text: 'إلغاء', style: 'cancel' },
      { text: 'تسجيل الخروج', style: 'destructive', onPress: () => logout() },
    ]);
  };

  const handleMenu = (id: string) => {
    if (id === 'subscription') navigation.navigate('Subscription', { source: 'profile_menu' });
    if (id === 'edit') navigation.navigate('EditProfile');
    if (id === 'records') navigation.navigate('PatientTabs', { screen: 'السجلات' });
    if (id === 'notifications') navigation.navigate('Notifications');
    if (id === 'payments') navigation.navigate('PaymentMethods');
    if (id === 'language') navigation.navigate('Language');
    if (id === 'privacy') navigation.navigate('Privacy');
    if (id === 'help') navigation.navigate('Help');
    if (id === 'about') navigation.navigate('About');
  };

  const completedCount = appointments.filter((a) => a.status === 'completed').length;
  const upcomingCount = appointments.filter((a) => a.status === 'confirmed' || a.status === 'pending').length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: tabScrollPad }}>
        {/* Header */}
        <LinearGradient colors={['#0EA5E9', '#0369A1', '#1E3A5F']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <View style={styles.headerBg1} />
          <View style={styles.headerBg2} />
          <View style={styles.profileSection}>
            <View style={styles.avatarWrapper}>
              {user?.avatar ? (
                <Image source={{ uri: user.avatar }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarInitials}>
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </Text>
                </View>
              )}
              <TouchableOpacity style={styles.editAvatarBtn}>
                <Ionicons name="camera" size={14} color={Colors.white} />
              </TouchableOpacity>
            </View>
            <Text style={styles.userName}>{user?.firstName} {user?.lastName}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <View style={styles.patientBadge}>
              <Ionicons name="person-circle-outline" size={13} color={Colors.white} />
              <Text style={styles.patientBadgeText}>Patient Account</Text>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{upcomingCount}</Text>
              <Text style={styles.statLabel}>Upcoming</Text>
            </View>
            <View style={styles.statDiv} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{completedCount}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statDiv} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>{(user as any)?.bloodType || 'A+'}</Text>
              <Text style={styles.statLabel}>Blood Type</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Health card */}
        <View style={styles.healthCard}>
          <View style={styles.healthRow}>
            <View style={styles.healthItem}>
              <Ionicons name="water-outline" size={18} color={Colors.error} />
              <Text style={styles.healthLabel}>Blood Type</Text>
              <Text style={styles.healthValue}>{(user as any)?.bloodType || 'A+'}</Text>
            </View>
            <View style={styles.healthDiv} />
            <View style={styles.healthItem}>
              <Ionicons name="person-outline" size={18} color={Colors.primary} />
              <Text style={styles.healthLabel}>Gender</Text>
              <Text style={styles.healthValue}>{(user as any)?.gender || 'Female'}</Text>
            </View>
            <View style={styles.healthDiv} />
            <View style={styles.healthItem}>
              <Ionicons name="warning-outline" size={18} color={Colors.warning} />
              <Text style={styles.healthLabel}>Allergies</Text>
              <Text style={styles.healthValue}>2</Text>
            </View>
          </View>
        </View>

        {/* Subscription status card */}
        {!premium && (
          <TouchableOpacity
            style={styles.upgradeCard}
            onPress={() => navigation.navigate('Subscription', { source: 'profile_card' })}
            activeOpacity={0.88}
          >
            <LinearGradient colors={['#1E3A5F', '#0284C7']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.upgradeGradient}>
              <View style={styles.upgradeContent}>
                <Ionicons name="star" size={22} color="#F59E0B" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.upgradeTitle}>ترقية إلى Premium</Text>
                  <Text style={styles.upgradeSubtitle}>2.5 د.ك / شهر · إلغاء في أي وقت</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.6)" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Menu */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleMenu(item.id)}
              style={[styles.menuItem, index === menuItems.length - 1 && { borderBottomWidth: 0 }]}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIconBox, item.id === 'subscription' && premium && styles.menuIconBoxGold]}>
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={item.id === 'subscription' && premium ? '#D97706' : Colors.primary}
                />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <View style={styles.menuRight}>
                {item.id === 'subscription' && premium && <PremiumBadge size="small" />}
                {item.badge && !premium && (
                  <View style={styles.menuBadge}>
                    <Text style={styles.menuBadgeText}>{item.badge}</Text>
                  </View>
                )}
                <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Biometrics toggle */}
        {biometricsAvailable && (
          <View style={styles.menuSection}>
            <TouchableOpacity
              style={[styles.menuItem, { borderBottomWidth: 0 }]}
              onPress={() => toggleBiometrics(!biometricsEnabled)}
              activeOpacity={0.7}
            >
              <View style={styles.menuIconBox}>
                <Ionicons name="finger-print-outline" size={20} color={Colors.primary} />
              </View>
              <Text style={styles.menuLabel}>تسجيل الدخول بالبصمة</Text>
              <View style={styles.menuRight}>
                <View style={[styles.toggleTrack, biometricsEnabled && styles.toggleTrackOn]}>
                  <View style={[styles.toggleThumb, biometricsEnabled && styles.toggleThumbOn]} />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Logout */}
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color={Colors.error} />
          <Text style={styles.logoutText}>تسجيل الخروج</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Shifaa v1.0.0 · شفاء</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingBottom: 24, paddingHorizontal: Spacing.xl, overflow: 'hidden' },
  headerBg1: {
    position: 'absolute', width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.07)', top: -40, right: -30,
  },
  headerBg2: {
    position: 'absolute', width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.05)', bottom: -20, left: 40,
  },
  profileSection: { alignItems: 'center', marginBottom: Spacing.lg },
  avatarWrapper: { position: 'relative', marginBottom: Spacing.md },
  avatar: { width: 96, height: 96, borderRadius: 48, borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)' },
  avatarPlaceholder: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)',
  },
  avatarInitials: { fontSize: 32, fontWeight: '700', color: Colors.white },
  editAvatarBtn: {
    position: 'absolute', bottom: 2, right: 2, width: 28, height: 28, borderRadius: 14,
    backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: Colors.white,
  },
  userName: { ...Typography.h3, color: Colors.white },
  userEmail: { ...Typography.body, color: 'rgba(255,255,255,0.75)', marginTop: 3 },
  patientBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8,
    backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 5,
    borderRadius: BorderRadius.circle,
  },
  patientBadgeText: { ...Typography.bodySmall, color: Colors.white, fontWeight: '500' },
  statsRow: {
    flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: BorderRadius.md, padding: Spacing.md,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNum: { ...Typography.h3, color: Colors.white },
  statLabel: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  statDiv: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)', marginVertical: 4 },
  healthCard: {
    backgroundColor: Colors.white, marginHorizontal: Spacing.xl, marginTop: -12,
    borderRadius: BorderRadius.md, padding: Spacing.base, ...Shadows.medium,
    marginBottom: Spacing.lg,
  },
  healthRow: { flexDirection: 'row', alignItems: 'center' },
  healthItem: { flex: 1, alignItems: 'center', gap: 4 },
  healthLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  healthValue: { ...Typography.label, color: Colors.textPrimary },
  healthDiv: { width: 1, height: 40, backgroundColor: Colors.borderLight },
  menuSection: {
    backgroundColor: Colors.white, marginHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md, ...Shadows.small, marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  menuIconBox: {
    width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  menuLabel: { ...Typography.body, color: Colors.textPrimary, flex: 1 },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  menuBadge: {
    width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  menuBadgeText: { fontSize: 10, fontWeight: '700', color: Colors.white },
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    marginHorizontal: Spacing.xl, height: 50, borderRadius: BorderRadius.md,
    backgroundColor: Colors.errorLight, marginBottom: Spacing.md,
  },
  logoutText: { ...Typography.button, color: Colors.error },
  toggleTrack: {
    width: 44, height: 24, borderRadius: 12, backgroundColor: Colors.border,
    justifyContent: 'center', padding: 2,
  },
  toggleTrackOn: { backgroundColor: Colors.primary },
  toggleThumb: {
    width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff',
  },
  toggleThumbOn: { alignSelf: 'flex-end' },
  upgradeCard: {
    marginHorizontal: Spacing.xl, marginBottom: Spacing.md,
    borderRadius: BorderRadius.lg, overflow: 'hidden',
  },
  upgradeGradient: { borderRadius: BorderRadius.lg },
  upgradeContent: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    padding: Spacing.base,
  },
  upgradeTitle: { ...Typography.label, color: '#fff' },
  upgradeSubtitle: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  menuIconBoxGold: { backgroundColor: '#FEF3C7' },
  version: { ...Typography.bodySmall, color: Colors.textMuted, textAlign: 'center', marginBottom: 32 },
});
