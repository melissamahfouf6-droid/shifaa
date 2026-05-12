import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { PatientStackParamList } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { Badge } from '../../components/common/Badge';
import { format, parseISO } from 'date-fns';
import { LinearGradient } from 'expo-linear-gradient';

type Route = RouteProp<PatientStackParamList, 'AppointmentDetails'>;

const statusConfig = {
  confirmed: { variant: 'success' as const, label: 'Confirmed' },
  pending: { variant: 'warning' as const, label: 'Pending Confirmation' },
  completed: { variant: 'info' as const, label: 'Completed' },
  cancelled: { variant: 'error' as const, label: 'Cancelled' },
};

export const AppointmentDetailsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute<Route>();
  const { appointment } = route.params;
  const { doctor } = appointment;
  const statusInfo = statusConfig[appointment.status];

  const formatDate = (d: string) => { try { return format(parseISO(d), 'EEEE, MMMM d, yyyy'); } catch { return d; } };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => (navigation as any).goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Appointment Details</Text>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="share-outline" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
        {/* Status banner */}
        <LinearGradient
          colors={appointment.status === 'confirmed' ? ['#059669', '#10B981'] :
                  appointment.status === 'pending' ? ['#D97706', '#F59E0B'] :
                  appointment.status === 'cancelled' ? ['#DC2626', '#EF4444'] : ['#0284C7', '#0EA5E9']}
          style={styles.statusBanner}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
        >
          <Ionicons
            name={appointment.status === 'confirmed' ? 'checkmark-circle' :
                  appointment.status === 'pending' ? 'time' :
                  appointment.status === 'cancelled' ? 'close-circle' : 'checkmark-done-circle'}
            size={24} color={Colors.white}
          />
          <Text style={styles.statusText}>{statusInfo.label}</Text>
          <Text style={styles.bookingId}>#SHF{appointment.id.toUpperCase().slice(-6)}</Text>
        </LinearGradient>

        {/* Doctor card */}
        <View style={styles.doctorCard}>
          <Image source={{ uri: doctor.avatar }} style={styles.docAvatar} />
          <View style={styles.docInfo}>
            <Text style={styles.docName}>Dr. {doctor.firstName} {doctor.lastName}</Text>
            <Text style={styles.docSpec}>{doctor.specialization}</Text>
            <View style={styles.docRating}>
              <Ionicons name="star" size={12} color="#F59E0B" />
              <Text style={styles.docRatingText}>{doctor.rating} ({doctor.reviewCount} reviews)</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.callBtn}>
            <Ionicons name="call-outline" size={20} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Appointment details */}
        <View style={styles.detailsCard}>
          <Text style={styles.cardTitle}>Appointment Info</Text>
          <DetailRow icon="calendar-outline" label="Date" value={formatDate(appointment.date)} />
          <DetailRow icon="time-outline" label="Time" value={appointment.time} />
          <DetailRow icon={appointment.type === 'video' ? 'videocam-outline' : 'location-outline'}
            label="Type" value={appointment.type === 'video' ? 'Video Consultation' : 'In-Person Visit'} />
          {appointment.type === 'in-person' && (
            <DetailRow icon="pin-outline" label="Location" value={doctor.clinicAddress} />
          )}
          <DetailRow icon="document-text-outline" label="Reason" value={appointment.reason} />
          {appointment.symptoms && (
            <DetailRow icon="medical-outline" label="Symptoms" value={appointment.symptoms} />
          )}
        </View>

        {/* Payment info */}
        <View style={styles.detailsCard}>
          <Text style={styles.cardTitle}>Payment</Text>
          <DetailRow icon="cash-outline" label="Consultation Fee" value={`${appointment.fee} KWD`} />
          <DetailRow icon="receipt-outline" label="Service Fee" value="1 KWD" />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalValue}>{appointment.fee + 1} KWD</Text>
          </View>
        </View>

        {/* Prescription if completed */}
        {appointment.prescription && (
          <View style={styles.detailsCard}>
            <Text style={styles.cardTitle}>Prescription</Text>
            <View style={styles.prescriptionBox}>
              <Ionicons name="document-text" size={20} color={Colors.primary} />
              <Text style={styles.prescriptionText}>{appointment.prescription}</Text>
            </View>
          </View>
        )}

        {/* Notes if completed */}
        {appointment.notes && (
          <View style={styles.detailsCard}>
            <Text style={styles.cardTitle}>Doctor's Notes</Text>
            <Text style={styles.notesText}>{appointment.notes}</Text>
          </View>
        )}

        {/* Actions for upcoming appointments */}
        {(appointment.status === 'confirmed' || appointment.status === 'pending') && (
          <View style={styles.actionsRow}>
            {appointment.type === 'video' && appointment.status === 'confirmed' && (
              <TouchableOpacity style={styles.videoCallBtn} activeOpacity={0.85}>
                <LinearGradient colors={[Colors.accent, '#7C3AED']} style={styles.videoCallGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                  <Ionicons name="videocam" size={18} color={Colors.white} />
                  <Text style={styles.videoCallText}>Join Video Call</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const DetailRow: React.FC<{ icon: string; label: string; value: string }> = ({ icon, label, value }) => (
  <View style={detailStyles.row}>
    <Ionicons name={icon as any} size={16} color={Colors.primary} />
    <Text style={detailStyles.label}>{label}</Text>
    <Text style={detailStyles.value}>{value}</Text>
  </View>
);

const detailStyles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 8,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight, gap: 10,
  },
  label: { ...Typography.body, color: Colors.textSecondary, width: 110 },
  value: { ...Typography.body, color: Colors.textPrimary, fontWeight: '500', flex: 1 },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 12, paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.white, ...Shadows.small,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { ...Typography.h4, color: Colors.textPrimary, flex: 1 },
  content: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 32 },
  statusBanner: {
    flexDirection: 'row', alignItems: 'center', padding: Spacing.base,
    borderRadius: BorderRadius.md, gap: 8,
  },
  statusText: { ...Typography.label, color: Colors.white, flex: 1 },
  bookingId: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.8)' },
  doctorCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  docAvatar: { width: 64, height: 64, borderRadius: 32 },
  docInfo: { flex: 1 },
  docName: { ...Typography.h5, color: Colors.textPrimary },
  docSpec: { ...Typography.body, color: Colors.primary, marginTop: 2 },
  docRating: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  docRatingText: { ...Typography.bodySmall, color: Colors.textSecondary },
  callBtn: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  detailsCard: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  cardTitle: { ...Typography.h5, color: Colors.textPrimary, marginBottom: Spacing.sm },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  totalLabel: { ...Typography.h5, color: Colors.textPrimary },
  totalValue: { ...Typography.h4, color: Colors.primary },
  prescriptionBox: {
    flexDirection: 'row', gap: 10, backgroundColor: Colors.primaryLight,
    padding: Spacing.md, borderRadius: BorderRadius.sm,
  },
  prescriptionText: { ...Typography.body, color: Colors.primaryDark, flex: 1, lineHeight: 22 },
  notesText: { ...Typography.body, color: Colors.textSecondary, lineHeight: 22 },
  actionsRow: { gap: Spacing.sm },
  videoCallBtn: { borderRadius: BorderRadius.lg, overflow: 'hidden' },
  videoCallGrad: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    height: 50, gap: 8,
  },
  videoCallText: { ...Typography.button, color: Colors.white },
});
