import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../../constants/theme';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  borderRadius = BorderRadius.sm,
  style,
}) => {
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(shimmer, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  const opacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0.75] });

  return (
    <Animated.View
      style={[{ width: width as any, height, borderRadius, backgroundColor: Colors.borderLight, opacity }, style]}
      accessibilityElementsHidden
      importantForAccessibility="no"
    />
  );
};

// ─── Skeleton Presets ────────────────────────────────────────────────────────

export const DoctorCardSkeleton: React.FC = () => (
  <View style={sk.card}>
    <View style={sk.row}>
      <Skeleton width={72} height={72} borderRadius={36} />
      <View style={sk.info}>
        <Skeleton width="60%" height={16} />
        <Skeleton width="40%" height={12} style={{ marginTop: 7 }} />
        <Skeleton width="50%" height={12} style={{ marginTop: 7 }} />
      </View>
    </View>
    <Skeleton width="100%" height={42} borderRadius={12} style={{ marginTop: 14 }} />
  </View>
);

export const AppointmentCardSkeleton: React.FC = () => (
  <View style={sk.card}>
    <View style={sk.row}>
      <Skeleton width={56} height={56} borderRadius={28} />
      <View style={sk.info}>
        <Skeleton width="55%" height={14} />
        <Skeleton width="35%" height={12} style={{ marginTop: 7 }} />
        <Skeleton width="45%" height={12} style={{ marginTop: 7 }} />
      </View>
      <Skeleton width={76} height={28} borderRadius={14} />
    </View>
  </View>
);

export const MessageRowSkeleton: React.FC = () => (
  <View style={sk.card}>
    <View style={sk.row}>
      <Skeleton width={50} height={50} borderRadius={25} />
      <View style={sk.info}>
        <View style={[sk.row, { justifyContent: 'space-between' }]}>
          <Skeleton width="45%" height={14} />
          <Skeleton width="20%" height={12} />
        </View>
        <Skeleton width="80%" height={12} style={{ marginTop: 7 }} />
      </View>
    </View>
  </View>
);

export const ProfileSkeleton: React.FC = () => (
  <View style={{ alignItems: 'center', padding: Spacing.xl }}>
    <Skeleton width={96} height={96} borderRadius={48} />
    <Skeleton width="50%" height={20} style={{ marginTop: 14 }} />
    <Skeleton width="35%" height={14} style={{ marginTop: 8 }} />
    <View style={[sk.row, { marginTop: 24, gap: 12 }]}>
      <Skeleton width={80} height={56} borderRadius={12} />
      <Skeleton width={80} height={56} borderRadius={12} />
      <Skeleton width={80} height={56} borderRadius={12} />
    </View>
  </View>
);

export const RecordCardSkeleton: React.FC = () => (
  <View style={sk.card}>
    <View style={[sk.row, { marginBottom: 10 }]}>
      <Skeleton width={40} height={40} borderRadius={8} />
      <View style={sk.info}>
        <Skeleton width="55%" height={14} />
        <Skeleton width="35%" height={12} style={{ marginTop: 6 }} />
      </View>
      <Skeleton width={60} height={24} borderRadius={12} />
    </View>
    <Skeleton width="100%" height={12} />
    <Skeleton width="70%" height={12} style={{ marginTop: 6 }} />
  </View>
);

export const HomeStatsSkeleton: React.FC = () => (
  <View style={[sk.row, { gap: 12, marginHorizontal: Spacing.xl }]}>
    <Skeleton width="48%" height={88} borderRadius={12} />
    <Skeleton width="48%" height={88} borderRadius={12} />
  </View>
);

const sk = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    marginBottom: Spacing.md,
  },
  row: { flexDirection: 'row', gap: Spacing.md, alignItems: 'center' },
  info: { flex: 1 },
});
