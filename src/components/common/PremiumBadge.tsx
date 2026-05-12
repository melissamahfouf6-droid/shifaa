import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface Props {
  size?: 'small' | 'medium';
  style?: object;
}

export const PremiumBadge: React.FC<Props> = ({ size = 'medium', style }) => {
  const isSmall = size === 'small';
  return (
    <LinearGradient
      colors={['#F59E0B', '#D97706']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.badge, isSmall && styles.badgeSmall, style]}
    >
      <Ionicons name="star" size={isSmall ? 9 : 11} color="#fff" />
      <Text style={[styles.text, isSmall && styles.textSmall]}>مميز</Text>
    </LinearGradient>
  );
};

// Lock icon overlay for gated features
export const PremiumLock: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <View style={[styles.lockCircle, { width: size * 1.8, height: size * 1.8, borderRadius: size }]}>
    <Ionicons name="lock-closed" size={size} color="#D97706" />
  </View>
);

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 20,
  },
  badgeSmall: { paddingHorizontal: 6, paddingVertical: 3 },
  text: { fontSize: 11, fontFamily: 'Tajawal_700Bold', color: '#fff' },
  textSmall: { fontSize: 10 },
  lockCircle: {
    backgroundColor: '#FEF3C7',
    alignItems: 'center', justifyContent: 'center',
  },
});
