import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Appointment } from '../../types';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { Badge } from '../common/Badge';
import { format, parseISO } from 'date-fns';

interface AppointmentCardProps {
  appointment: Appointment;
  onPress: () => void;
  onCancel?: () => void;
  onReschedule?: () => void;
  onStartCall?: () => void;
}

const statusConfig = {
  confirmed: { label: 'Confirmed', variant: 'success' as const },
  pending: { label: 'Pending', variant: 'warning' as const },
  completed: { label: 'Completed', variant: 'info' as const },
  cancelled: { label: 'Cancelled', variant: 'error' as const },
};

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  onPress,
  onCancel,
  onReschedule,
  onStartCall,
}) => {
  const { doctor, date, time, type, status, reason, fee } = appointment;
  const statusInfo = statusConfig[status];

  let formattedDate = date;
  try {
    formattedDate = format(parseISO(date), 'EEE, MMM d, yyyy');
  } catch {}

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <View style={styles.header}>
        <View style={styles.doctorRow}>
          <Image source={{ uri: doctor.avatar }} style={styles.avatar} />
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>
              Dr. {doctor.firstName} {doctor.lastName}
            </Text>
            <Text style={styles.specialization}>{doctor.specialization}</Text>
          </View>
        </View>
        <Badge label={statusInfo.label} variant={statusInfo.variant} size="small" dot />
      </View>

      <View style={styles.divider} />

      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Ionicons name="calendar-outline" size={15} color={Colors.primary} />
          <Text style={styles.detailText}>{formattedDate}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={15} color={Colors.primary} />
          <Text style={styles.detailText}>{time}</Text>
        </View>
        <View style={styles.detailItem}>
          {type === 'video' ? (
            <Ionicons name="videocam-outline" size={15} color={Colors.accent} />
          ) : (
            <Ionicons name="location-outline" size={15} color={Colors.secondary} />
          )}
          <Text style={[styles.detailText, { color: type === 'video' ? Colors.accent : Colors.secondary }]}>
            {type === 'video' ? 'Video Consultation' : 'In-Person Visit'}
          </Text>
        </View>
      </View>

      {reason ? (
        <View style={styles.reasonRow}>
          <Ionicons name="document-text-outline" size={13} color={Colors.textSecondary} />
          <Text style={styles.reasonText} numberOfLines={1}>{reason}</Text>
        </View>
      ) : null}

      {(status === 'confirmed' || status === 'pending') && (
        <View style={styles.actions}>
          {status === 'confirmed' && type === 'video' && (
            <TouchableOpacity onPress={onStartCall} style={styles.videoBtn}>
              <Ionicons name="videocam" size={14} color={Colors.white} />
              <Text style={styles.videoBtnText}>Start Call</Text>
            </TouchableOpacity>
          )}
          {onReschedule && (
            <TouchableOpacity onPress={onReschedule} style={styles.actionBtn}>
              <Text style={styles.actionBtnText}>Reschedule</Text>
            </TouchableOpacity>
          )}
          {onCancel && (
            <TouchableOpacity onPress={onCancel} style={[styles.actionBtn, styles.cancelBtn]}>
              <Text style={[styles.actionBtnText, styles.cancelBtnText]}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      <View style={styles.footer}>
        <Text style={styles.feeLabel}>Consultation Fee</Text>
        <Text style={styles.feeAmount}>{fee} KWD</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    marginBottom: Spacing.md,
    ...Shadows.medium,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  doctorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: Spacing.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    ...Typography.h5,
    color: Colors.textPrimary,
  },
  specialization: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: Spacing.md,
  },
  details: {
    gap: 6,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    ...Typography.body,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: Spacing.sm,
    backgroundColor: Colors.background,
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  reasonText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
    flexWrap: 'wrap',
  },
  videoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.lg,
    gap: 5,
    flex: 1,
    justifyContent: 'center',
  },
  videoBtnText: {
    ...Typography.buttonSmall,
    color: Colors.white,
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cancelBtn: {
    borderColor: Colors.errorLight,
    backgroundColor: Colors.errorLight,
  },
  actionBtnText: {
    ...Typography.buttonSmall,
    color: Colors.textSecondary,
  },
  cancelBtnText: {
    color: Colors.error,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  feeLabel: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  feeAmount: {
    ...Typography.h5,
    color: Colors.primary,
  },
});
