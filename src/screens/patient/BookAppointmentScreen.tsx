import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Image, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PatientStackParamList, Appointment } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { timeSlots, bookedSlots, visitReasons } from '../../data/mockData';
import { Calendar } from 'react-native-calendars';
import { format, addDays, parseISO } from 'date-fns';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useAppointmentStore } from '../../store/appointmentStore';

type Nav = NativeStackNavigationProp<PatientStackParamList>;
type Route = RouteProp<PatientStackParamList, 'BookAppointment'>;

const steps = ['Date & Time', 'Details', 'Review', 'Payment'];

export const BookAppointmentScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { doctor } = route.params;
  const { addAppointment } = useAppointmentStore();

  const [step, setStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentType, setAppointmentType] = useState<'in-person' | 'video'>('in-person');
  const [reason, setReason] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [processing, setProcessing] = useState(false);

  const today = format(new Date(), 'yyyy-MM-dd');
  const markedDates: Record<string, any> = {};
  for (let i = 0; i < 30; i++) {
    const d = format(addDays(new Date(), i), 'yyyy-MM-dd');
    if (i % 5 !== 0 && i % 6 !== 0) {
      markedDates[d] = { marked: true, dotColor: Colors.secondary };
    }
  }
  if (selectedDate) markedDates[selectedDate] = { selected: true, selectedColor: Colors.primary };

  const canProceed = () => {
    if (step === 0) return selectedDate && selectedTime;
    if (step === 1) return reason.length > 0;
    if (step === 2) return true;
    return false;
  };

  const handleNext = () => {
    if (step < 3) setStep(s => s + 1);
  };

  const handlePayment = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 2000));
    setProcessing(false);

    const appointment: Appointment = {
      id: `a${Date.now()}`,
      patientId: 'p1',
      doctorId: doctor.id,
      doctor,
      date: selectedDate,
      time: selectedTime,
      type: appointmentType,
      status: 'confirmed',
      reason,
      symptoms,
      fee: doctor.consultationFee,
      createdAt: new Date().toISOString(),
    };
    addAppointment(appointment);
    navigation.replace('BookingSuccess', { appointment });
  };

  const formatDateDisplay = (dateStr: string) => {
    try { return format(parseISO(dateStr), 'EEEE, MMMM d, yyyy'); } catch { return dateStr; }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => step > 0 ? setStep(s => s - 1) : navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Appointment</Text>
        <Text style={styles.stepIndicator}>{step + 1}/{steps.length}</Text>
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        {steps.map((s, i) => (
          <View key={s} style={styles.stepWrapper}>
            <View style={[
              styles.stepDot,
              i < step && { backgroundColor: Colors.secondary },
              i === step && { backgroundColor: Colors.primary, ...Shadows.primary },
              i > step && { backgroundColor: Colors.border },
            ]}>
              {i < step ? (
                <Ionicons name="checkmark" size={14} color={Colors.white} />
              ) : (
                <Text style={styles.stepDotText}>{i + 1}</Text>
              )}
            </View>
            <Text style={[styles.stepLabel, i === step && { color: Colors.primary }]}>{s}</Text>
            {i < steps.length - 1 && <View style={[styles.stepLine, i < step && { backgroundColor: Colors.secondary }]} />}
          </View>
        ))}
      </View>

      {/* Doctor mini card */}
      <View style={styles.doctorMini}>
        <Image source={{ uri: doctor.avatar }} style={styles.doctorMiniAvatar} />
        <View style={styles.doctorMiniInfo}>
          <Text style={styles.doctorMiniName}>Dr. {doctor.firstName} {doctor.lastName}</Text>
          <Text style={styles.doctorMiniSpec}>{doctor.specialization}</Text>
        </View>
        <View style={styles.feePill}>
          <Text style={styles.feePillText}>{doctor.consultationFee} KWD</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>

        {/* Step 1: Date & Time */}
        {step === 0 && (
          <View style={styles.stepContent}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Select Date</Text>
              <Calendar
                minDate={today}
                maxDate={format(addDays(new Date(), 30), 'yyyy-MM-dd')}
                markedDates={markedDates}
                onDayPress={(day: any) => { setSelectedDate(day.dateString); setSelectedTime(''); }}
                theme={{
                  selectedDayBackgroundColor: Colors.primary,
                  todayTextColor: Colors.primary,
                  arrowColor: Colors.primary,
                  dotColor: Colors.secondary,
                  textMonthFontWeight: '700',
                  textDayFontSize: 14,
                  calendarBackground: 'transparent',
                }}
              />
            </View>

            {selectedDate && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Select Time</Text>
                <Text style={styles.cardSubtitle}>{formatDateDisplay(selectedDate)}</Text>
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
                        <Text style={[
                          styles.slotText,
                          isBooked && styles.slotTextBooked,
                          isSelected && styles.slotTextSelected,
                        ]}>
                          {slot}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </View>
        )}

        {/* Step 2: Details */}
        {step === 1 && (
          <View style={styles.stepContent}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Appointment Type</Text>
              <View style={styles.typeRow}>
                <TouchableOpacity
                  onPress={() => setAppointmentType('in-person')}
                  style={[styles.typeCard, appointmentType === 'in-person' && styles.typeCardActive]}
                >
                  <View style={[styles.typeIcon, { backgroundColor: appointmentType === 'in-person' ? Colors.secondaryLight : Colors.background }]}>
                    <Ionicons name="location" size={24} color={appointmentType === 'in-person' ? Colors.secondary : Colors.textSecondary} />
                  </View>
                  <Text style={[styles.typeTitle, appointmentType === 'in-person' && { color: Colors.secondary }]}>In-Person</Text>
                  <Text style={styles.typeDesc}>{doctor.clinicName}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setAppointmentType('video')}
                  style={[styles.typeCard, appointmentType === 'video' && styles.typeCardVideoActive]}
                >
                  <View style={[styles.typeIcon, { backgroundColor: appointmentType === 'video' ? Colors.accentLight : Colors.background }]}>
                    <Ionicons name="videocam" size={24} color={appointmentType === 'video' ? Colors.accent : Colors.textSecondary} />
                  </View>
                  <Text style={[styles.typeTitle, appointmentType === 'video' && { color: Colors.accent }]}>Video Call</Text>
                  <Text style={styles.typeDesc}>From anywhere</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Reason for Visit</Text>
              <View style={styles.reasonGrid}>
                {visitReasons.map((r) => (
                  <TouchableOpacity
                    key={r}
                    onPress={() => setReason(r)}
                    style={[styles.reasonChip, reason === r && styles.reasonChipActive]}
                  >
                    <Text style={[styles.reasonText, reason === r && styles.reasonTextActive]}>{r}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Describe Your Symptoms</Text>
              <Text style={styles.cardSubtitle}>Optional — help the doctor prepare</Text>
              <View style={styles.textAreaWrapper}>
                <Input
                  label="Symptoms & Notes"
                  value={symptoms}
                  onChangeText={setSymptoms}
                  multiline
                  numberOfLines={4}
                  containerStyle={{ marginBottom: 0 }}
                />
              </View>
            </View>
          </View>
        )}

        {/* Step 3: Review */}
        {step === 2 && (
          <View style={styles.stepContent}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Appointment Summary</Text>
              <View style={styles.summaryList}>
                <SummaryRow icon="person" label="Doctor" value={`Dr. ${doctor.firstName} ${doctor.lastName}`} />
                <SummaryRow icon="medical" label="Specialization" value={doctor.specialization} />
                <SummaryRow icon="calendar" label="Date" value={formatDateDisplay(selectedDate)} />
                <SummaryRow icon="time" label="Time" value={selectedTime} />
                <SummaryRow icon={appointmentType === 'video' ? 'videocam' : 'location'} label="Type"
                  value={appointmentType === 'video' ? 'Video Consultation' : 'In-Person Visit'} />
                <SummaryRow icon="document-text" label="Reason" value={reason} />
                {appointmentType === 'in-person' && (
                  <SummaryRow icon="pin" label="Location" value={doctor.clinicAddress} />
                )}
              </View>
            </View>

            <View style={styles.feeCard}>
              <LinearGradient colors={['#F0F9FF', '#E0F2FE']} style={styles.feeGradient}>
                <View style={styles.feeRow}>
                  <Text style={styles.feeLbl}>Consultation Fee</Text>
                  <Text style={styles.feeVal}>{doctor.consultationFee} KWD</Text>
                </View>
                <View style={styles.feeRow}>
                  <Text style={styles.feeLbl}>Service Fee</Text>
                  <Text style={styles.feeVal}>1 KWD</Text>
                </View>
                <View style={styles.feeDivider} />
                <View style={styles.feeRow}>
                  <Text style={styles.feeTotalLbl}>Total Amount</Text>
                  <Text style={styles.feeTotalVal}>{doctor.consultationFee + 1} KWD</Text>
                </View>
              </LinearGradient>
            </View>

            <Button title="Proceed to Payment" onPress={handleNext} />
          </View>
        )}

        {/* Step 4: Payment */}
        {step === 3 && (
          <View style={styles.stepContent}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Payment Method</Text>
              {[
                { id: 'card', icon: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, KNET' },
                { id: 'wallet', icon: 'wallet', label: 'Digital Wallet', desc: 'Apple Pay, Google Pay' },
                { id: 'insurance', icon: 'shield-checkmark', label: 'Health Insurance', desc: 'Verified insurance only' },
              ].map((pm) => (
                <TouchableOpacity
                  key={pm.id}
                  onPress={() => setPaymentMethod(pm.id)}
                  style={[styles.paymentCard, paymentMethod === pm.id && styles.paymentCardActive]}
                >
                  <View style={[styles.paymentIcon, paymentMethod === pm.id && { backgroundColor: Colors.primaryLight }]}>
                    <Ionicons name={pm.icon as any} size={22} color={paymentMethod === pm.id ? Colors.primary : Colors.textSecondary} />
                  </View>
                  <View style={styles.paymentInfo}>
                    <Text style={[styles.paymentLabel, paymentMethod === pm.id && { color: Colors.primary }]}>{pm.label}</Text>
                    <Text style={styles.paymentDesc}>{pm.desc}</Text>
                  </View>
                  <View style={[styles.radioOuter, paymentMethod === pm.id && { borderColor: Colors.primary }]}>
                    {paymentMethod === pm.id && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              ))}
            </View>

            {paymentMethod === 'card' && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Card Details</Text>
                <Input label="Card Number" value="" onChangeText={() => {}} keyboardType="numeric"
                  leftIcon={<Ionicons name="card-outline" size={18} color={Colors.textSecondary} />} />
                <View style={styles.row}>
                  <View style={{ flex: 1 }}>
                    <Input label="Expiry Date" value="" onChangeText={() => {}} placeholder="MM/YY" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Input label="CVV" value="" onChangeText={() => {}} keyboardType="numeric" secureTextEntry />
                  </View>
                </View>
                <Input label="Cardholder Name" value="" onChangeText={() => {}} autoCapitalize="words" />
              </View>
            )}

            <View style={[styles.feeCard, { marginBottom: Spacing.base }]}>
              <LinearGradient colors={['#F0F9FF', '#E0F2FE']} style={styles.feeGradient}>
                <View style={styles.feeRow}>
                  <Text style={styles.feeLbl}>Total Amount</Text>
                  <Text style={styles.feeTotalVal}>{doctor.consultationFee + 1} KWD</Text>
                </View>
              </LinearGradient>
            </View>

            <Button
              title={`Pay ${doctor.consultationFee + 1} KWD`}
              onPress={handlePayment}
              loading={processing}
            />
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA for steps 0-1 */}
      {step < 2 && (
        <View style={styles.bottomCTA}>
          <Button
            title={step === 0 ? 'Continue' : 'Review Booking'}
            onPress={handleNext}
            disabled={!canProceed()}
            icon={<Ionicons name="arrow-forward" size={18} color={Colors.white} />}
            iconPosition="right"
          />
        </View>
      )}
    </View>
  );
};

const SummaryRow: React.FC<{ icon: string; label: string; value: string }> = ({ icon, label, value }) => (
  <View style={summaryStyles.row}>
    <View style={summaryStyles.iconBox}>
      <Ionicons name={icon as any} size={16} color={Colors.primary} />
    </View>
    <Text style={summaryStyles.label}>{label}</Text>
    <Text style={summaryStyles.value} numberOfLines={2}>{value}</Text>
  </View>
);

const summaryStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: Colors.borderLight, gap: 10 },
  iconBox: { width: 28, height: 28, borderRadius: 8, backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  label: { ...Typography.bodySmall, color: Colors.textSecondary, width: 100 },
  value: { ...Typography.body, color: Colors.textPrimary, flex: 1, fontWeight: '500' },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', paddingBottom: 12, paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.white, ...Shadows.small, gap: 12,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { ...Typography.h4, color: Colors.textPrimary, flex: 1 },
  stepIndicator: { ...Typography.bodySmall, color: Colors.textSecondary },
  progressContainer: {
    flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center',
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md,
    backgroundColor: Colors.white, gap: 0,
  },
  stepWrapper: { alignItems: 'center', position: 'relative', flex: 1 },
  stepDot: {
    width: 28, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  stepDotText: { fontSize: 12, fontWeight: '600', color: Colors.white },
  stepLabel: { ...Typography.caption, color: Colors.textMuted, marginTop: 4, textAlign: 'center' },
  stepLine: {
    position: 'absolute', top: 14, left: '75%', right: '-75%',
    height: 2, backgroundColor: Colors.border, zIndex: -1,
  },
  doctorMini: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: Colors.white, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  doctorMiniAvatar: { width: 44, height: 44, borderRadius: 22 },
  doctorMiniInfo: { flex: 1 },
  doctorMiniName: { ...Typography.label, color: Colors.textPrimary },
  doctorMiniSpec: { ...Typography.bodySmall, color: Colors.textSecondary },
  feePill: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: BorderRadius.circle, backgroundColor: Colors.primaryLight },
  feePillText: { ...Typography.label, color: Colors.primary },
  content: { padding: Spacing.xl, paddingBottom: 100 },
  stepContent: { gap: Spacing.md },
  card: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, padding: Spacing.base, ...Shadows.small },
  cardTitle: { ...Typography.h5, color: Colors.textPrimary, marginBottom: 4 },
  cardSubtitle: { ...Typography.body, color: Colors.textSecondary, marginBottom: Spacing.md },
  slotsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: Spacing.sm },
  slotChip: {
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: BorderRadius.md,
    borderWidth: 1.5, borderColor: Colors.border, backgroundColor: Colors.white,
    minWidth: 88, alignItems: 'center',
  },
  slotBooked: { backgroundColor: Colors.borderLight, borderColor: Colors.borderLight },
  slotSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  slotText: { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '500' },
  slotTextBooked: { color: Colors.textMuted, textDecorationLine: 'line-through' },
  slotTextSelected: { color: Colors.white },
  typeRow: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.sm },
  typeCard: {
    flex: 1, borderRadius: BorderRadius.md, padding: Spacing.base,
    borderWidth: 2, borderColor: Colors.border, alignItems: 'center', gap: 6,
  },
  typeCardActive: { borderColor: Colors.secondary, backgroundColor: '#F0FDF4' },
  typeCardVideoActive: { borderColor: Colors.accent, backgroundColor: '#FAF5FF' },
  typeIcon: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  typeTitle: { ...Typography.label, color: Colors.textPrimary },
  typeDesc: { ...Typography.bodySmall, color: Colors.textSecondary, textAlign: 'center' },
  reasonGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: Spacing.sm },
  reasonChip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: BorderRadius.circle,
    borderWidth: 1.5, borderColor: Colors.border,
  },
  reasonChipActive: { backgroundColor: Colors.primaryLight, borderColor: Colors.primary },
  reasonText: { ...Typography.bodySmall, color: Colors.textSecondary, fontWeight: '500' },
  reasonTextActive: { color: Colors.primaryDark },
  textAreaWrapper: {},
  summaryList: { gap: 0 },
  feeCard: { borderRadius: BorderRadius.md, overflow: 'hidden', ...Shadows.small },
  feeGradient: { padding: Spacing.base },
  feeRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  feeLbl: { ...Typography.body, color: Colors.textSecondary },
  feeVal: { ...Typography.body, color: Colors.textPrimary, fontWeight: '500' },
  feeDivider: { height: 1, backgroundColor: Colors.border, marginVertical: 6 },
  feeTotalLbl: { ...Typography.h5, color: Colors.textPrimary },
  feeTotalVal: { ...Typography.h4, color: Colors.primary },
  paymentCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1.5, borderColor: Colors.border, borderRadius: BorderRadius.md,
    padding: Spacing.base, marginBottom: Spacing.sm,
  },
  paymentCardActive: { borderColor: Colors.primary, backgroundColor: '#F0F9FF' },
  paymentIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: Colors.background, alignItems: 'center', justifyContent: 'center' },
  paymentInfo: { flex: 1 },
  paymentLabel: { ...Typography.label, color: Colors.textPrimary },
  paymentDesc: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 2 },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: Colors.border, alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  row: { flexDirection: 'row', gap: Spacing.sm },
  bottomCTA: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: Colors.white, paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base, paddingBottom: 28,
    borderTopWidth: 1, borderTopColor: Colors.borderLight,
    ...Shadows.large,
  },
});
