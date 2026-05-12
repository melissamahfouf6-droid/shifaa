import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTabScrollPadding } from '../../utils/layout';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PatientStackParamList } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { AR } from '../../constants/arabic';
import { useAuthStore } from '../../store/authStore';
import { useAppointmentStore } from '../../store/appointmentStore';
import { mockDoctors, specializations, mockNotifications } from '../../data/mockData';
import { Doctor } from '../../types';
import { Avatar } from '../../components/common/Avatar';
import { DoctorCard } from '../../components/doctor/DoctorCard';
import { Badge } from '../../components/common/Badge';
import { format, parseISO } from 'date-fns';
import { useSubscriptionStore } from '../../store/subscriptionStore';
import { UpgradeBanner } from '../../components/common/UpgradeBanner';
import { analytics } from '../../hooks/useAnalytics';

const { width } = Dimensions.get('window');

type Nav = NativeStackNavigationProp<PatientStackParamList>;

const specializationIcons: Record<string, string> = {
  Cardiology: 'heart',
  Dermatology: 'color-palette',
  Pediatrics: 'happy',
  Orthopedics: 'fitness',
  'General Physician': 'medkit',
  Dentistry: 'sunny',
  Psychiatry: 'brain',
  ENT: 'ear',
};

const specializationColors: Record<string, string> = {
  Cardiology: '#FEE2E2',
  Dermatology: '#EDE9FE',
  Pediatrics: '#FEF3C7',
  Orthopedics: '#DBEAFE',
  'General Physician': '#D1FAE5',
  Dentistry: '#CFFAFE',
  Psychiatry: '#FCE7F3',
  ENT: '#ECFCCB',
};

const specializationIconColors: Record<string, string> = {
  Cardiology: '#EF4444',
  Dermatology: '#8B5CF6',
  Pediatrics: '#F59E0B',
  Orthopedics: '#3B82F6',
  'General Physician': '#10B981',
  Dentistry: '#06B6D4',
  Psychiatry: '#EC4899',
  ENT: '#84CC16',
};

export const HomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const tabScrollPad = useTabScrollPadding();
  const navigation = useNavigation<Nav>();
  const { user } = useAuthStore();
  const { appointments } = useAppointmentStore();
  const { isPremium } = useSubscriptionStore();
  const premium = isPremium();
  const [search, setSearch] = useState('');

  useEffect(() => { analytics.screen('HomeScreen'); }, []);

  const unreadCount = mockNotifications.filter((n) => !n.isRead).length;
  const nextAppointment = appointments.find((a) => a.status === 'confirmed' || a.status === 'pending');
  const topDoctors = mockDoctors.filter((d) => d.rating >= 4.7);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return AR.greeting_morning;
    if (h < 17) return AR.greeting_afternoon;
    return AR.greeting_evening;
  };

  const handleSearch = () => {
    navigation.navigate('DoctorsList', { title: search || 'All Doctors' });
  };

  const handleSpecialization = (name: string) => {
    navigation.navigate('DoctorsList', { specialization: name, title: name });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Hero Header */}
      <LinearGradient
        colors={['#0EA5E9', '#0369A1', '#1E3A5F']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 8 }]}
      >
        <View style={styles.headerCircle1} />
        <View style={styles.headerCircle2} />

        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.navigate('EditProfile')} activeOpacity={0.8}>
            <Avatar
              uri={user?.avatar}
              name={`${user?.firstName} ${user?.lastName}`}
              size={44}
              showStatus
              status="online"
            />
          </TouchableOpacity>
          <View style={styles.headerGreeting}>
            <Text style={styles.greetingSmall}>{getGreeting()} 👋</Text>
            <Text style={styles.greetingName}>{user?.firstName} {user?.lastName}</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Notifications')}
            style={styles.notifBtn}
          >
            <Ionicons name="notifications-outline" size={22} color={Colors.white} />
            {unreadCount > 0 && (
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <TouchableOpacity onPress={handleSearch} activeOpacity={0.9} style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color={Colors.textSecondary} />
          <Text style={styles.searchPlaceholder}>{AR.searchDoctors}</Text>
          <View style={styles.filterBtn}>
            <Ionicons name="options-outline" size={18} color={Colors.primary} />
          </View>
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabScrollPad }]}
      >
        {/* Next Appointment Banner */}
        {nextAppointment && (
          <TouchableOpacity
            onPress={() => navigation.navigate('AppointmentDetails', { appointment: nextAppointment })}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#0EA5E9', '#8B5CF6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.nextApptBanner}
            >
              <View style={styles.nextApptLeft}>
                <Badge label="Next Appointment" variant="primary" size="small" style={{ backgroundColor: 'rgba(255,255,255,0.25)' }} />
                <Text style={styles.nextApptDoc}>
                  Dr. {nextAppointment.doctor.firstName} {nextAppointment.doctor.lastName}
                </Text>
                <Text style={styles.nextApptSpec}>{nextAppointment.doctor.specialization}</Text>
                <View style={styles.nextApptMeta}>
                  <Ionicons name="calendar-outline" size={13} color="rgba(255,255,255,0.8)" />
                  <Text style={styles.nextApptMetaText}>
                    {(() => { try { return format(parseISO(nextAppointment.date), 'MMM d'); } catch { return nextAppointment.date; } })()} · {nextAppointment.time}
                  </Text>
                  <View style={styles.metaDot} />
                  {nextAppointment.type === 'video' ? (
                    <Ionicons name="videocam-outline" size={13} color="rgba(255,255,255,0.8)" />
                  ) : (
                    <Ionicons name="location-outline" size={13} color="rgba(255,255,255,0.8)" />
                  )}
                  <Text style={styles.nextApptMetaText}>
                    {nextAppointment.type === 'video' ? 'Video' : 'In-Person'}
                  </Text>
                </View>
              </View>
              <Image source={{ uri: nextAppointment.doctor.avatar }} style={styles.nextApptAvatar} />
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: Colors.primaryLight }]}>
            <Ionicons name="calendar" size={22} color={Colors.primary} />
            <Text style={styles.statNum}>
              {appointments.filter((a) => a.status === 'confirmed' || a.status === 'pending').length}
            </Text>
            <Text style={styles.statLabel}>{AR.upcoming}</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: Colors.secondaryLight }]}>
            <Ionicons name="checkmark-circle" size={22} color={Colors.secondary} />
            <Text style={styles.statNum}>{appointments.filter((a) => a.status === 'completed').length}</Text>
            <Text style={styles.statLabel}>مكتملة</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: Colors.accentLight }]}>
            <Ionicons name="heart" size={22} color={Colors.accent} />
            <Text style={styles.statNum}>{mockDoctors.filter((d) => d.isVerified).length}</Text>
            <Text style={styles.statLabel}>أطباء محفوظون</Text>
          </View>
        </View>

        {/* Upgrade banner for free users */}
        {!premium && (
          <View style={styles.section}>
            <UpgradeBanner
              onUpgrade={() => (navigation as any).navigate('Subscription', { source: 'home_banner' })}
              onDismiss={undefined}
            />
          </View>
        )}

        {/* Arabic Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{AR.quickActions}</Text>
          <View style={styles.quickActionsGrid}>
            {[
              { icon: '🔍', label: AR.symptomChecker, color: '#EDE9FE', iconColor: Colors.accent, screen: 'SymptomChecker' },
              { icon: '🤖', label: AR.aiDoctor, color: '#DBEAFE', iconColor: Colors.primary, screen: 'AIChat' },
              { icon: '💊', label: AR.medicationTracker, color: '#D1FAE5', iconColor: Colors.secondary, screen: 'MedicationTracker' },
              { icon: '🆘', label: AR.emergency, color: '#FEE2E2', iconColor: Colors.error, screen: 'Emergency' },
              { icon: '👨‍👩‍👧‍👦', label: AR.familyHealth, color: '#FEF3C7', iconColor: '#D97706', screen: 'FamilyHealth' },
              { icon: '📅', label: AR.bookNow, color: Colors.primaryLight, iconColor: Colors.primaryDark, screen: 'DoctorsList' },
            ].map((action) => (
              <TouchableOpacity
                key={action.label}
                onPress={() => (navigation as any).navigate(action.screen)}
                style={[styles.quickActionCard, { backgroundColor: action.color }]}
                activeOpacity={0.8}
              >
                <Text style={styles.quickActionIcon}>{action.icon}</Text>
                <Text style={[styles.quickActionLabel, { color: action.iconColor }]} numberOfLines={2}>
                  {action.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Specializations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{AR.specializations}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('DoctorsList', {})}>
              <Text style={styles.seeAll}>{AR.seeAll}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.specializationsGrid}>
            {specializations.slice(0, 8).map((spec) => (
              <TouchableOpacity
                key={spec.id}
                onPress={() => handleSpecialization(spec.name)}
                activeOpacity={0.8}
                style={[styles.specCard, { backgroundColor: specializationColors[spec.name] || '#F1F5F9' }]}
              >
                <View
                  style={[
                    styles.specIconBox,
                    { backgroundColor: (specializationColors[spec.name] || '#F1F5F9') },
                  ]}
                >
                  <Ionicons
                    name={(specializationIcons[spec.name] || 'medical') as any}
                    size={28}
                    color={specializationIconColors[spec.name] || Colors.primary}
                  />
                </View>
                <Text style={styles.specName} numberOfLines={2}>{spec.name}</Text>
                <Text style={styles.specCount}>{spec.doctorCount} doctors</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Top Rated Doctors */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{AR.topDoctors}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('DoctorsList', {})}>
              <Text style={styles.seeAll}>{AR.seeAll}</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {topDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                horizontal
                onPress={() => navigation.navigate('DoctorProfile', { doctor })}
                onBook={() => navigation.navigate('BookAppointment', { doctor })}
              />
            ))}
          </ScrollView>
        </View>

        {/* Recent Appointments */}
        <View style={[styles.section, { marginBottom: Spacing.xl }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{AR.appointments}</Text>
            <TouchableOpacity onPress={() => {}}>
              <Text style={styles.seeAll}>{AR.seeAll}</Text>
            </TouchableOpacity>
          </View>

          {appointments.slice(0, 3).map((apt) => (
            <TouchableOpacity
              key={apt.id}
              onPress={() => navigation.navigate('AppointmentDetails', { appointment: apt })}
              activeOpacity={0.85}
              style={styles.recentCard}
            >
              <Image source={{ uri: apt.doctor.avatar }} style={styles.recentAvatar} />
              <View style={styles.recentInfo}>
                <Text style={styles.recentName}>Dr. {apt.doctor.firstName} {apt.doctor.lastName}</Text>
                <Text style={styles.recentSpec}>{apt.doctor.specialization}</Text>
                <View style={styles.recentMeta}>
                  <Ionicons name="calendar-outline" size={12} color={Colors.textMuted} />
                  <Text style={styles.recentMetaText}>
                    {(() => { try { return format(parseISO(apt.date), 'MMM d, yyyy'); } catch { return apt.date; } })()} · {apt.time}
                  </Text>
                </View>
              </View>
              <Badge
                label={apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                variant={
                  apt.status === 'confirmed' ? 'success' :
                  apt.status === 'pending' ? 'warning' :
                  apt.status === 'cancelled' ? 'error' : 'info'
                }
                size="small"
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingBottom: 24,
    paddingHorizontal: Spacing.xl,
    position: 'relative',
    overflow: 'hidden',
  },
  headerCircle1: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.07)', top: -60, right: -50,
  },
  headerCircle2: {
    position: 'absolute', width: 150, height: 150, borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.05)', bottom: -40, left: 20,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: Spacing.lg },
  headerGreeting: { flex: 1 },
  greetingSmall: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.75)' },
  greetingName: { ...Typography.h4, color: Colors.white },
  notifBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute', top: 6, right: 6,
    width: 16, height: 16, borderRadius: 8,
    backgroundColor: Colors.error,
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1.5, borderColor: Colors.primary,
  },
  notifBadgeText: { fontSize: 9, color: Colors.white, fontWeight: '700' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.white, borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.base, height: 48, gap: 8,
    ...Shadows.small,
  },
  searchPlaceholder: { ...Typography.body, color: Colors.textMuted, flex: 1 },
  filterBtn: {
    width: 32, height: 32, borderRadius: 10,
    backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  scroll: { flex: 1 },
  scrollContent: { padding: Spacing.xl },
  nextApptBanner: {
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.base,
    overflow: 'hidden',
    ...Shadows.primary,
  },
  nextApptLeft: { flex: 1, gap: 4 },
  nextApptDoc: { ...Typography.h5, color: Colors.white, marginTop: 4 },
  nextApptSpec: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.75)' },
  nextApptMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  nextApptMetaText: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.85)', fontWeight: '500' },
  metaDot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: 'rgba(255,255,255,0.5)' },
  nextApptAvatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)' },
  statsRow: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.xl },
  statCard: {
    flex: 1, borderRadius: BorderRadius.md, padding: Spacing.md,
    alignItems: 'center', gap: 4,
  },
  statNum: { ...Typography.h3, color: Colors.textPrimary },
  statLabel: { ...Typography.bodySmall, color: Colors.textSecondary, textAlign: 'center' },
  section: { marginBottom: Spacing.lg },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.base },
  sectionTitle: { ...Typography.h4, color: Colors.textPrimary },
  seeAll: { ...Typography.label, color: Colors.primary },
  quickActionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, marginTop: Spacing.sm },
  quickActionCard: {
    width: (width - Spacing.xl * 2 - Spacing.md * 2) / 3,
    borderRadius: BorderRadius.md, padding: Spacing.md,
    alignItems: 'center', gap: 6, ...Shadows.small,
  },
  quickActionIcon: { fontSize: 26 },
  quickActionLabel: { ...Typography.bodySmall, fontFamily: 'Tajawal_700Bold', textAlign: 'center', lineHeight: 18 },
  specializationsGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md,
  },
  specCard: {
    width: (width - Spacing.xl * 2 - Spacing.md * 3) / 4,
    borderRadius: BorderRadius.md, padding: Spacing.sm,
    alignItems: 'center', gap: 4,
    ...Shadows.small,
  },
  specIconBox: {
    width: 48, height: 48, borderRadius: 16,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 2,
  },
  specName: { ...Typography.caption, color: Colors.textPrimary, fontWeight: '600', textAlign: 'center' },
  specCount: { ...Typography.caption, color: Colors.textSecondary, textAlign: 'center' },
  horizontalScroll: { marginHorizontal: -Spacing.xl, paddingHorizontal: Spacing.xl },
  recentCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, marginBottom: Spacing.md, gap: Spacing.md,
    ...Shadows.small,
  },
  recentAvatar: { width: 48, height: 48, borderRadius: 24 },
  recentInfo: { flex: 1 },
  recentName: { ...Typography.label, color: Colors.textPrimary },
  recentSpec: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 2 },
  recentMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  recentMetaText: { ...Typography.caption, color: Colors.textMuted },
});
