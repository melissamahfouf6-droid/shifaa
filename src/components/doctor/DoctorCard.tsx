import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Doctor } from '../../types';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../constants/theme';
import { Badge } from '../common/Badge';

interface DoctorCardProps {
  doctor: Doctor;
  onPress: () => void;
  onBook: () => void;
  horizontal?: boolean;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({
  doctor,
  onPress,
  onBook,
  horizontal = false,
}) => {
  if (horizontal) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.horizontalCard}>
        <View style={styles.horizontalImageContainer}>
          <Image source={{ uri: doctor.avatar }} style={styles.horizontalImage} />
          {doctor.isVerified && (
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />
            </View>
          )}
        </View>
        <Text style={styles.horizontalName} numberOfLines={1}>
          Dr. {doctor.firstName}
        </Text>
        <Text style={styles.horizontalSpec} numberOfLines={1}>
          {doctor.specialization}
        </Text>
        <View style={styles.horizontalRating}>
          <Ionicons name="star" size={11} color="#F59E0B" />
          <Text style={styles.ratingText}>{doctor.rating}</Text>
        </View>
        <Text style={styles.horizontalFee}>{doctor.consultationFee} KWD</Text>
        <TouchableOpacity onPress={onBook} style={styles.bookBtn} activeOpacity={0.85}>
          <Text style={styles.bookBtnText}>Book</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <View style={styles.leftSection}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: doctor.avatar }} style={styles.image} />
          {doctor.isVerified && (
            <View style={styles.verifiedBadgeList}>
              <Ionicons name="checkmark-circle" size={18} color={Colors.primary} />
            </View>
          )}
        </View>
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            Dr. {doctor.firstName} {doctor.lastName}
          </Text>
          {doctor.isAvailableToday && (
            <Badge label="Today" variant="success" size="small" dot />
          )}
        </View>

        <Text style={styles.specialization}>{doctor.specialization}</Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="star" size={13} color="#F59E0B" />
            <Text style={styles.statText}>{doctor.rating}</Text>
            <Text style={styles.statMuted}>({doctor.reviewCount})</Text>
          </View>
          <View style={styles.dot} />
          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={13} color={Colors.textSecondary} />
            <Text style={styles.statText}>{doctor.yearsOfExperience} yrs</Text>
          </View>
        </View>

        <View style={styles.clinicRow}>
          <Ionicons name="location-outline" size={13} color={Colors.textMuted} />
          <Text style={styles.clinicText} numberOfLines={1}>
            {doctor.clinicName}
          </Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.fee}>
            <Text style={styles.feeAmount}>{doctor.consultationFee}</Text>
            <Text style={styles.feeCurrency}> KWD</Text>
          </Text>
          <TouchableOpacity onPress={onBook} style={styles.bookButton} activeOpacity={0.85}>
            <Text style={styles.bookButtonText}>Book Appointment</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    marginBottom: Spacing.md,
    ...Shadows.medium,
    gap: Spacing.md,
  },
  leftSection: {},
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  verifiedBadgeList: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    ...Typography.h5,
    color: Colors.textPrimary,
    flex: 1,
  },
  specialization: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  statText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  statMuted: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textMuted,
  },
  clinicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  clinicText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    flex: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  fee: {},
  feeAmount: {
    ...Typography.h4,
    color: Colors.textPrimary,
  },
  feeCurrency: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  bookButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BorderRadius.lg,
  },
  bookButtonText: {
    ...Typography.buttonSmall,
    color: Colors.white,
  },
  // Horizontal card styles
  horizontalCard: {
    width: 140,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginRight: Spacing.md,
    alignItems: 'center',
    ...Shadows.medium,
  },
  horizontalImageContainer: {
    position: 'relative',
    marginBottom: Spacing.sm,
  },
  horizontalImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  horizontalName: {
    ...Typography.label,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  horizontalSpec: {
    ...Typography.bodySmall,
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 2,
  },
  horizontalRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 4,
  },
  ratingText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  horizontalFee: {
    ...Typography.label,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bookBtn: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: BorderRadius.circle,
    marginTop: 8,
  },
  bookBtnText: {
    ...Typography.buttonSmall,
    color: Colors.primary,
    fontSize: 11,
  },
});
