import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, StatusBar, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PatientStackParamList } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { mockReviews, timeSlots, bookedSlots } from '../../data/mockData';
import { Badge } from '../../components/common/Badge';
import { Calendar } from 'react-native-calendars';
import { format, addDays } from 'date-fns';

const { width } = Dimensions.get('window');
type Nav = NativeStackNavigationProp<PatientStackParamList>;
type Route = RouteProp<PatientStackParamList, 'DoctorProfile'>;

const tabs = ['About', 'Reviews', 'Availability'];

export const DoctorProfileScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { doctor } = route.params;
  const [activeTab, setActiveTab] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [isFavorited, setIsFavorited] = useState(false);

  const today = format(new Date(), 'yyyy-MM-dd');
  const markedDates: Record<string, any> = {};
  for (let i = 0; i < 30; i++) {
    const d = format(addDays(new Date(), i), 'yyyy-MM-dd');
    if (i % 5 !== 0 && i % 6 !== 0) {
      markedDates[d] = {
        marked: true,
        dotColor: Colors.secondary,
        selected: d === selectedDate,
        selectedColor: Colors.primary,
      };
    }
  }
  if (selectedDate) markedDates[selectedDate] = { selected: true, selectedColor: Colors.primary };

  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: mockReviews.filter((r) => Math.floor(r.rating) === star).length,
    percent: (mockReviews.filter((r) => Math.floor(r.rating) === star).length / mockReviews.length) * 100,
  }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Floating header */}
      <View style={[styles.floatingHeader, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="share-outline" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsFavorited(!isFavorited)} style={styles.headerBtn}>
            <Ionicons
              name={isFavorited ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorited ? Colors.error : Colors.textPrimary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Profile hero */}
        <LinearGradient colors={['#0EA5E9', '#0284C7', '#1E3A5F']} style={styles.heroGradient}>
          <View style={styles.heroContent}>
            <View style={styles.avatarContainer}>
              <Image source={{ uri: doctor.avatar }} style={styles.avatar} />
              {doctor.isVerified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark-circle" size={22} color={Colors.primary} />
                </View>
              )}
            </View>
            <Text style={styles.doctorName}>Dr. {doctor.firstName} {doctor.lastName}</Text>
            <Text style={styles.specialization}>{doctor.specialization}</Text>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={16} color="#F59E0B" />
              <Text style={styles.rating}>{doctor.rating}</Text>
              <Text style={styles.ratingCount}>({doctor.reviewCount} reviews)</Text>
              <View style={styles.heroSep} />
              <Ionicons name="time-outline" size={15} color="rgba(255,255,255,0.8)" />
              <Text style={styles.ratingCount}>{doctor.yearsOfExperience} years exp.</Text>
            </View>

            {doctor.isAvailableToday && (
              <Badge label="Available Today" variant="success" size="small" style={{ alignSelf: 'center', marginTop: 8 }} />
            )}
          </View>
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{doctor.yearsOfExperience}+</Text>
            <Text style={styles.statLabel}>Years Exp.</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{doctor.reviewCount}</Text>
            <Text style={styles.statLabel}>Reviews</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{doctor.consultationFee} KWD</Text>
            <Text style={styles.statLabel}>Fee</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {tabs.map((tab, index) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(index)}
              style={[styles.tab, activeTab === index && styles.tabActive]}
            >
              <Text style={[styles.tabText, activeTab === index && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tabContent}>
          {/* About Tab */}
          {activeTab === 0 && (
            <View style={styles.aboutTab}>
              <View style={styles.aboutCard}>
                <Text style={styles.cardTitle}>About</Text>
                <Text style={styles.bioText}>{doctor.bio}</Text>
              </View>

              <View style={styles.aboutCard}>
                <Text style={styles.cardTitle}>Education</Text>
                {doctor.education.map((edu, i) => (
                  <View key={i} style={styles.eduItem}>
                    <View style={styles.eduIcon}>
                      <Ionicons name="school" size={18} color={Colors.primary} />
                    </View>
                    <View style={styles.eduInfo}>
                      <Text style={styles.eduDegree}>{edu.degree}</Text>
                      <Text style={styles.eduInstitution}>{edu.institution}</Text>
                      <Text style={styles.eduYear}>{edu.year}</Text>
                    </View>
                  </View>
                ))}
              </View>

              <View style={styles.aboutCard}>
                <Text style={styles.cardTitle}>Certifications</Text>
                {doctor.certifications.map((cert, i) => (
                  <View key={i} style={styles.certItem}>
                    <Ionicons name="ribbon-outline" size={16} color={Colors.secondary} />
                    <Text style={styles.certText}>{cert}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.aboutCard}>
                <Text style={styles.cardTitle}>Languages</Text>
                <View style={styles.langRow}>
                  {doctor.languages.map((lang, i) => (
                    <View key={i} style={styles.langChip}>
                      <Text style={styles.langText}>{lang}</Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.aboutCard}>
                <Text style={styles.cardTitle}>Clinic Information</Text>
                <View style={styles.clinicRow}>
                  <Ionicons name="business-outline" size={18} color={Colors.primary} />
                  <Text style={styles.clinicText}>{doctor.clinicName}</Text>
                </View>
                <View style={styles.clinicRow}>
                  <Ionicons name="location-outline" size={18} color={Colors.textSecondary} />
                  <Text style={styles.clinicText}>{doctor.clinicAddress}</Text>
                </View>
                <View style={styles.clinicRow}>
                  <Ionicons name="call-outline" size={18} color={Colors.textSecondary} />
                  <Text style={styles.clinicText}>{doctor.clinicPhone}</Text>
                </View>
              </View>

              <View style={styles.aboutCard}>
                <Text style={styles.cardTitle}>Working Hours</Text>
                {doctor.workingHours.map((wh, i) => (
                  <View key={i} style={styles.hoursRow}>
                    <Text style={[styles.hoursDay, wh.isOff && { color: Colors.textMuted }]}>{wh.day}</Text>
                    <Text style={[styles.hoursTime, wh.isOff && { color: Colors.error }]}>
                      {wh.isOff ? 'Closed' : `${wh.startTime} - ${wh.endTime}`}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Reviews Tab */}
          {activeTab === 1 && (
            <View style={styles.reviewsTab}>
              <View style={styles.aboutCard}>
                <View style={styles.overallRating}>
                  <View style={styles.ratingBig}>
                    <Text style={styles.ratingBigNum}>{doctor.rating}</Text>
                    <View style={styles.starsRow}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Ionicons
                          key={s}
                          name={s <= Math.floor(doctor.rating) ? 'star' : 'star-outline'}
                          size={18}
                          color="#F59E0B"
                        />
                      ))}
                    </View>
                    <Text style={styles.totalReviews}>{doctor.reviewCount} reviews</Text>
                  </View>
                  <View style={styles.breakdownList}>
                    {ratingBreakdown.map((r) => (
                      <View key={r.star} style={styles.breakdownRow}>
                        <Text style={styles.breakdownStar}>{r.star}</Text>
                        <Ionicons name="star" size={11} color="#F59E0B" />
                        <View style={styles.breakdownBar}>
                          <View style={[styles.breakdownFill, { width: `${r.percent}%` }]} />
                        </View>
                        <Text style={styles.breakdownCount}>{r.count}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>

              {mockReviews.map((review) => (
                <View key={review.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <Image source={{ uri: review.patientAvatar }} style={styles.reviewAvatar} />
                    <View style={styles.reviewMeta}>
                      <Text style={styles.reviewerName}>{review.patientName}</Text>
                      <Text style={styles.reviewDate}>{review.date}</Text>
                    </View>
                    <View style={styles.reviewStars}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Ionicons key={s} name={s <= review.rating ? 'star' : 'star-outline'} size={13} color="#F59E0B" />
                      ))}
                    </View>
                  </View>
                  <Text style={styles.reviewText}>{review.comment}</Text>
                  <View style={styles.helpfulRow}>
                    <Ionicons name="thumbs-up-outline" size={14} color={Colors.textSecondary} />
                    <Text style={styles.helpfulText}>{review.helpful} found helpful</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* Availability Tab */}
          {activeTab === 2 && (
            <View style={styles.availabilityTab}>
              <View style={styles.aboutCard}>
                <Text style={styles.cardTitle}>Select Date</Text>
                <Calendar
                  minDate={today}
                  maxDate={format(addDays(new Date(), 30), 'yyyy-MM-dd')}
                  markedDates={markedDates}
                  onDayPress={(day: any) => setSelectedDate(day.dateString)}
                  theme={{
                    selectedDayBackgroundColor: Colors.primary,
                    todayTextColor: Colors.primary,
                    arrowColor: Colors.primary,
                    dotColor: Colors.secondary,
                    textMonthFontWeight: '600',
                    textDayFontSize: 14,
                  }}
                />
              </View>

              {selectedDate ? (
                <View style={styles.aboutCard}>
                  <Text style={styles.cardTitle}>Available Time Slots</Text>
                  <Text style={styles.slotSubtitle}>{selectedDate}</Text>
                  <View style={styles.slotsGrid}>
                    {timeSlots.map((slot) => {
                      const isBooked = bookedSlots.includes(slot);
                      const isSelected = selectedTime === slot;
                      return (
                        <TouchableOpacity
                          key={slot}
                          disabled={isBooked}
                          onPress={() => setSelectedTime(slot)}
                          style={[
                            styles.slotChip,
                            isBooked && styles.slotBooked,
                            isSelected && styles.slotSelected,
                          ]}
                        >
                          <Text
                            style={[
                              styles.slotText,
                              isBooked && styles.slotTextBooked,
                              isSelected && styles.slotTextSelected,
                            ]}
                          >
                            {slot}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {selectedTime && (
                    <TouchableOpacity
                      onPress={() => navigation.navigate('BookAppointment', { doctor })}
                      activeOpacity={0.85}
                    >
                      <LinearGradient
                        colors={Colors.gradientPrimary}
                        style={styles.bookSlotBtn}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                      >
                        <Text style={styles.bookSlotText}>Book {selectedTime}</Text>
                        <Ionicons name="arrow-forward" size={18} color={Colors.white} />
                      </LinearGradient>
                    </TouchableOpacity>
                  )}
                </View>
              ) : (
                <View style={styles.selectDateHint}>
                  <Ionicons name="calendar-outline" size={32} color={Colors.textMuted} />
                  <Text style={styles.selectDateText}>Select a date to see available slots</Text>
                </View>
              )}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sticky CTA */}
      <View style={styles.stickyActions}>
        <View style={styles.feePreview}>
          <Text style={styles.feeLabel}>Consultation Fee</Text>
          <Text style={styles.feeValue}>{doctor.consultationFee} KWD</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('BookAppointment', { doctor })}
          activeOpacity={0.85}
          style={styles.bookBtnWrapper}
        >
          <LinearGradient
            colors={Colors.gradientPrimary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bookBtn}
          >
            <Text style={styles.bookBtnText}>Book Appointment</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  floatingHeader: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.xl, paddingBottom: 8,
  },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center', justifyContent: 'center',
    ...Shadows.small,
  },
  headerActions: { flexDirection: 'row', gap: 8 },
  heroGradient: { paddingTop: 100, paddingBottom: 32, alignItems: 'center' },
  heroContent: { alignItems: 'center', paddingHorizontal: Spacing.xl },
  avatarContainer: { position: 'relative', marginBottom: 16 },
  avatar: { width: 108, height: 108, borderRadius: 54, borderWidth: 4, borderColor: 'rgba(255,255,255,0.5)' },
  verifiedBadge: {
    position: 'absolute', bottom: 4, right: 4,
    backgroundColor: Colors.white, borderRadius: 13,
  },
  doctorName: { ...Typography.h2, color: Colors.white, textAlign: 'center' },
  specialization: { ...Typography.body, color: 'rgba(255,255,255,0.8)', marginTop: 4, fontWeight: '500' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 12 },
  rating: { ...Typography.h5, color: Colors.white },
  ratingCount: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.75)' },
  heroSep: { width: 1, height: 12, backgroundColor: 'rgba(255,255,255,0.4)', marginHorizontal: 4 },
  statsRow: {
    flexDirection: 'row', backgroundColor: Colors.white,
    marginHorizontal: Spacing.xl, borderRadius: BorderRadius.md,
    padding: Spacing.base, marginTop: -20,
    ...Shadows.medium,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { ...Typography.h4, color: Colors.textPrimary },
  statLabel: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: Colors.borderLight, marginVertical: 4 },
  tabsContainer: {
    flexDirection: 'row', backgroundColor: Colors.white,
    marginHorizontal: Spacing.xl, marginTop: Spacing.md,
    borderRadius: BorderRadius.lg, padding: 4,
    ...Shadows.small,
  },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: BorderRadius.md },
  tabActive: { backgroundColor: Colors.primary },
  tabText: { ...Typography.label, color: Colors.textSecondary },
  tabTextActive: { color: Colors.white },
  tabContent: { padding: Spacing.xl },
  aboutTab: { gap: Spacing.md },
  aboutCard: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  cardTitle: { ...Typography.h5, color: Colors.textPrimary, marginBottom: Spacing.md },
  bioText: { ...Typography.body, color: Colors.textSecondary, lineHeight: 22 },
  eduItem: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.md },
  eduIcon: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center',
  },
  eduInfo: { flex: 1 },
  eduDegree: { ...Typography.label, color: Colors.textPrimary },
  eduInstitution: { ...Typography.body, color: Colors.textSecondary, marginTop: 2 },
  eduYear: { ...Typography.bodySmall, color: Colors.textMuted, marginTop: 1 },
  certItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  certText: { ...Typography.body, color: Colors.textPrimary, flex: 1 },
  langRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  langChip: {
    paddingHorizontal: 14, paddingVertical: 6, borderRadius: BorderRadius.circle,
    backgroundColor: Colors.background, borderWidth: 1, borderColor: Colors.border,
  },
  langText: { ...Typography.label, color: Colors.textSecondary },
  clinicRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm, marginBottom: Spacing.sm },
  clinicText: { ...Typography.body, color: Colors.textSecondary, flex: 1 },
  hoursRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  hoursDay: { ...Typography.label, color: Colors.textPrimary, width: 90 },
  hoursTime: { ...Typography.body, color: Colors.textSecondary },
  reviewsTab: { gap: Spacing.md },
  overallRating: { flexDirection: 'row', gap: Spacing.xl },
  ratingBig: { alignItems: 'center' },
  ratingBigNum: { fontSize: 48, fontWeight: '700', color: Colors.textPrimary, lineHeight: 52 },
  starsRow: { flexDirection: 'row', gap: 2, marginTop: 4 },
  totalReviews: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 4 },
  breakdownList: { flex: 1, gap: 4 },
  breakdownRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  breakdownStar: { ...Typography.bodySmall, color: Colors.textPrimary, width: 12 },
  breakdownBar: { flex: 1, height: 6, backgroundColor: Colors.borderLight, borderRadius: 3, overflow: 'hidden' },
  breakdownFill: { height: '100%', backgroundColor: '#F59E0B', borderRadius: 3 },
  breakdownCount: { ...Typography.bodySmall, color: Colors.textSecondary, width: 18 },
  reviewCard: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  reviewHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginBottom: Spacing.sm },
  reviewAvatar: { width: 44, height: 44, borderRadius: 22 },
  reviewMeta: { flex: 1 },
  reviewerName: { ...Typography.label, color: Colors.textPrimary },
  reviewDate: { ...Typography.bodySmall, color: Colors.textMuted, marginTop: 2 },
  reviewStars: { flexDirection: 'row', gap: 2 },
  reviewText: { ...Typography.body, color: Colors.textSecondary, lineHeight: 22 },
  helpfulRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: Spacing.sm },
  helpfulText: { ...Typography.bodySmall, color: Colors.textSecondary },
  availabilityTab: { gap: Spacing.md },
  slotSubtitle: { ...Typography.body, color: Colors.textSecondary, marginBottom: Spacing.md },
  slotsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: Spacing.base },
  slotChip: {
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: BorderRadius.md,
    borderWidth: 1.5, borderColor: Colors.border, backgroundColor: Colors.white,
  },
  slotBooked: { backgroundColor: Colors.borderLight, borderColor: Colors.borderLight },
  slotSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  slotText: { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '500' },
  slotTextBooked: { color: Colors.textMuted, textDecorationLine: 'line-through' },
  slotTextSelected: { color: Colors.white },
  bookSlotBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    height: 48, borderRadius: BorderRadius.lg, gap: 8,
  },
  bookSlotText: { ...Typography.button, color: Colors.white },
  selectDateHint: { alignItems: 'center', paddingVertical: Spacing.xl, gap: 8 },
  selectDateText: { ...Typography.body, color: Colors.textSecondary },
  stickyActions: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base, paddingBottom: 28,
    borderTopWidth: 1, borderTopColor: Colors.borderLight,
    ...Shadows.large,
  },
  feePreview: {},
  feeLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  feeValue: { ...Typography.h4, color: Colors.primary },
  bookBtnWrapper: { flex: 1 },
  bookBtn: { height: 50, borderRadius: BorderRadius.lg, alignItems: 'center', justifyContent: 'center' },
  bookBtnText: { ...Typography.button, color: Colors.white },
});
