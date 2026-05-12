import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';

interface Props {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  onUpgrade: () => void;
  onDismiss?: () => void;
  compact?: boolean;
}

export const UpgradeBanner: React.FC<Props> = ({
  title = 'ترقية إلى Premium',
  subtitle = 'وصول غير محدود لجميع الميزات',
  ctaLabel = 'ابدأ الآن',
  onUpgrade,
  onDismiss,
  compact = false,
}) => {
  const slideIn = useRef(new Animated.Value(compact ? 0 : 40)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(slideIn, { toValue: 0, useNativeDriver: true, speed: 14, bounciness: 5 }),
      Animated.timing(fadeIn, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  }, []);

  if (compact) {
    return (
      <TouchableOpacity onPress={onUpgrade} activeOpacity={0.88}>
        <LinearGradient
          colors={['#F59E0B', '#D97706']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={styles.compact}
        >
          <Ionicons name="star" size={15} color="#fff" />
          <Text style={styles.compactText}>{title}</Text>
          <Ionicons name="chevron-forward" size={14} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <Animated.View style={{ opacity: fadeIn, transform: [{ translateY: slideIn }] }}>
      <LinearGradient
        colors={['#1E3A5F', '#0284C7']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.banner}
      >
        {/* Decorative circles */}
        <View style={styles.circle1} />
        <View style={styles.circle2} />

        {onDismiss && (
          <TouchableOpacity style={styles.dismiss} onPress={onDismiss} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="close" size={16} color="rgba(255,255,255,0.6)" />
          </TouchableOpacity>
        )}

        <View style={styles.starRow}>
          {[0, 1, 2].map(i => (
            <Ionicons key={i} name="star" size={14} color="#F59E0B" />
          ))}
        </View>
        <Text style={styles.bannerTitle}>{title}</Text>
        <Text style={styles.bannerSubtitle}>{subtitle}</Text>

        <View style={styles.featureRow}>
          {['مواعيد غير محدودة', 'ذكاء اصطناعي', 'ملفات عائلية'].map(f => (
            <View key={f} style={styles.featureChip}>
              <Ionicons name="checkmark" size={11} color="#F59E0B" />
              <Text style={styles.featureChipText}>{f}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.ctaBtn} onPress={onUpgrade} activeOpacity={0.88}>
          <Text style={styles.ctaText}>{ctaLabel}</Text>
          <Text style={styles.ctaPrice}> · 2.5 د.ك/شهر</Text>
        </TouchableOpacity>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  banner: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    overflow: 'hidden',
    position: 'relative',
  },
  circle1: {
    position: 'absolute', width: 160, height: 160, borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.05)', top: -50, right: -40,
  },
  circle2: {
    position: 'absolute', width: 100, height: 100, borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.04)', bottom: -30, left: 20,
  },
  dismiss: { position: 'absolute', top: Spacing.md, left: Spacing.md, zIndex: 1 },
  starRow: { flexDirection: 'row', gap: 4, marginBottom: Spacing.sm },
  bannerTitle: { ...Typography.h4, color: '#fff', marginBottom: 4 },
  bannerSubtitle: { ...Typography.body, color: 'rgba(255,255,255,0.75)', marginBottom: Spacing.base },
  featureRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.lg },
  featureChip: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 20,
    paddingHorizontal: 10, paddingVertical: 5,
  },
  featureChipText: { fontSize: 11, fontFamily: 'Tajawal_500Medium', color: '#fff' },
  ctaBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#F59E0B', borderRadius: BorderRadius.lg,
    paddingVertical: 14,
  },
  ctaText: { ...Typography.button, color: '#fff' },
  ctaPrice: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.85)' },

  // Compact variant
  compact: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 14, paddingVertical: 7,
  },
  compactText: { ...Typography.labelSmall, color: '#fff', flex: 1 },
});
