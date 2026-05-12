import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, StatusBar, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp, CommonActions } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PatientStackParamList } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { format, parseISO } from 'date-fns';

type Nav = NativeStackNavigationProp<PatientStackParamList>;
type Route = RouteProp<PatientStackParamList, 'BookingSuccess'>;

export const BookingSuccessScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const route = useRoute<Route>();
  const { appointment } = route.params;
  const { doctor } = appointment;

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  const formatDate = (dateStr: string) => {
    try { return format(parseISO(dateStr), 'EEEE, MMMM d, yyyy'); } catch { return dateStr; }
  };

  const goHome = () => {
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'PatientTabs' }] })
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0369A1']} style={[styles.topSection, { paddingTop: insets.top + 32 }]}>
        <View style={styles.bgCircle1} />
        <View style={styles.bgCircle2} />
        <Animated.View style={[styles.successCircle, { transform: [{ scale: scaleAnim }] }]}>
          <LinearGradient colors={[Colors.secondary, Colors.secondaryDark]} style={styles.checkCircle}>
            <Ionicons name="checkmark" size={44} color={Colors.white} />
          </LinearGradient>
        </Animated.View>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.successSubtitle}>Your appointment has been successfully scheduled</Text>
        </Animated.View>
      </LinearGradient>

      <Animated.View style={[styles.detailsSection, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        {/* Doctor card */}
        <View style={styles.doctorCard}>
          <Image source={{ uri: doctor.avatar }} style={styles.docAvatar} />
          <View style={styles.docInfo}>
            <Text style={styles.docName}>Dr. {doctor.firstName} {doctor.lastName}</Text>
            <Text style={styles.docSpec}>{doctor.specialization}</Text>
            <Text style={styles.docClinic}>{doctor.clinicName}</Text>
          </View>
        </View>

        {/* Appointment details */}
        <View style={styles.detailCards}>
          <View style={styles.detailItem}>
            <View style={[styles.detailIcon, { backgroundColor: Colors.primaryLight }]}>
              <Ionicons name="calendar" size={20} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{formatDate(appointment.date)}</Text>
            </View>
          </View>
          <View style={styles.detailItem}>
            <View style={[styles.detailIcon, { backgroundColor: Colors.secondaryLight }]}>
              <Ionicons name="time" size={20} color={Colors.secondary} />
            </View>
            <View>
              <Text style={styles.detailLabel}>Time</Text>
              <Text style={styles.detailValue}>{appointment.time}</Text>
            </View>
          </View>
          <View style={styles.detailItem}>
            <View style={[styles.detailIcon, { backgroundColor: Colors.accentLight }]}>
              <Ionicons name={appointment.type === 'video' ? 'videocam' : 'location'} size={20} color={Colors.accent} />
            </View>
            <View>
              <Text style={styles.detailLabel}>Type</Text>
              <Text style={styles.detailValue}>
                {appointment.type === 'video' ? 'Video Consultation' : 'In-Person Visit'}
              </Text>
            </View>
          </View>
          <View style={styles.detailItem}>
            <View style={[styles.detailIcon, { backgroundColor: '#FEF3C7' }]}>
              <Ionicons name="cash" size={20} color={Colors.warning} />
            </View>
            <View>
              <Text style={styles.detailLabel}>Amount Paid</Text>
              <Text style={styles.detailValue}>{appointment.fee + 1} KWD</Text>
            </View>
          </View>
        </View>

        {/* Booking ID */}
        <View style={styles.idCard}>
          <Text style={styles.idLabel}>Booking ID</Text>
          <Text style={styles.idValue}>#SHF{appointment.id.toUpperCase().slice(-8)}</Text>
        </View>

        {/* Action buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.secondaryAction} activeOpacity={0.8}>
            <Ionicons name="calendar-outline" size={18} color={Colors.primary} />
            <Text style={styles.secondaryActionText}>Add to Calendar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryAction} activeOpacity={0.8}>
            <Ionicons name="download-outline" size={18} color={Colors.primary} />
            <Text style={styles.secondaryActionText}>Download Receipt</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={goHome} activeOpacity={0.85}>
          <LinearGradient
            colors={Colors.gradientPrimary}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.homeBtn}
          >
            <Ionicons name="home-outline" size={18} color={Colors.white} />
            <Text style={styles.homeBtnText}>Back to Home</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topSection: {
    paddingBottom: 48, alignItems: 'center',
    position: 'relative', overflow: 'hidden', gap: 12,
  },
  bgCircle1: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)', top: -60, right: -50,
  },
  bgCircle2: {
    position: 'absolute', width: 150, height: 150, borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.06)', bottom: -40, left: 20,
  },
  successCircle: { marginBottom: 8 },
  checkCircle: {
    width: 96, height: 96, borderRadius: 48,
    alignItems: 'center', justifyContent: 'center',
    ...Shadows.large,
  },
  successTitle: { ...Typography.h2, color: Colors.white, textAlign: 'center' },
  successSubtitle: {
    ...Typography.body, color: 'rgba(255,255,255,0.8)',
    textAlign: 'center', marginTop: 4, paddingHorizontal: Spacing.xl,
  },
  detailsSection: {
    flex: 1, marginHorizontal: Spacing.xl, marginTop: -24,
    backgroundColor: Colors.white, borderRadius: BorderRadius.xl,
    padding: Spacing.lg, ...Shadows.large,
    gap: Spacing.md,
  },
  doctorCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.background, borderRadius: BorderRadius.md, padding: Spacing.md,
  },
  docAvatar: { width: 56, height: 56, borderRadius: 28 },
  docInfo: { flex: 1 },
  docName: { ...Typography.h5, color: Colors.textPrimary },
  docSpec: { ...Typography.body, color: Colors.primary, marginTop: 2 },
  docClinic: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 1 },
  detailCards: { gap: Spacing.sm },
  detailItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  detailIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  detailLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  detailValue: { ...Typography.label, color: Colors.textPrimary, marginTop: 2 },
  idCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: Colors.background, borderRadius: BorderRadius.md, padding: Spacing.md,
    borderWidth: 1, borderColor: Colors.border, borderStyle: 'dashed',
  },
  idLabel: { ...Typography.body, color: Colors.textSecondary },
  idValue: { ...Typography.h5, color: Colors.primary },
  actions: { flexDirection: 'row', gap: Spacing.md },
  secondaryAction: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 6, height: 44, borderRadius: BorderRadius.lg,
    borderWidth: 1.5, borderColor: Colors.primary,
  },
  secondaryActionText: { ...Typography.buttonSmall, color: Colors.primary },
  homeBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    height: 50, borderRadius: BorderRadius.lg, gap: 8,
  },
  homeBtnText: { ...Typography.button, color: Colors.white },
});
