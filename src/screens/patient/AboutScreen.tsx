import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { ShifaaLogo } from '../../components/common/ShifaaLogo';

const stats = [
  { value: '500+', label: 'Verified Doctors' },
  { value: '50K+', label: 'Patients Served' },
  { value: '4.9', label: 'App Rating' },
  { value: '24/7', label: 'Support' },
];

const links = [
  { icon: 'document-text-outline', label: 'Terms of Service', url: 'https://shifaa.kw/terms' },
  { icon: 'shield-outline', label: 'Privacy Policy', url: 'https://shifaa.kw/privacy' },
  { icon: 'star-outline', label: 'Rate the App', url: 'https://apps.apple.com' },
  { icon: 'share-social-outline', label: 'Share Shifaa', url: '' },
];

export const AboutScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Shifaa</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>

        {/* Brand hero */}
        <LinearGradient colors={['#0EA5E9', '#8B5CF6']} style={styles.brandCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <View style={styles.brandBg} />
          <ShifaaLogo size="large" variant="light" showText style={{ alignSelf: 'center' }} />
          <Text style={styles.brandTagline}>Your Health, Our Priority</Text>
          <Text style={styles.brandVersion}>Version 1.0.0</Text>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsGrid}>
          {stats.map(stat => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Mission */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Our Mission</Text>
          <Text style={styles.cardText}>
            Shifaa (شفاء — meaning "cure" in Arabic) was built to make quality healthcare accessible to everyone in Kuwait and the Gulf region.
            {'\n\n'}
            We connect patients with verified, trusted doctors across all specializations — making it easy to book appointments, consult online, and manage your health records in one place.
          </Text>
        </View>

        {/* Links */}
        <View style={styles.linksList}>
          {links.map((link, i) => (
            <TouchableOpacity
              key={link.label}
              onPress={() => link.url && Linking.openURL(link.url)}
              style={[styles.linkRow, i < links.length - 1 && styles.linkBorder]}
              activeOpacity={0.7}
            >
              <View style={styles.linkIcon}>
                <Ionicons name={link.icon as any} size={20} color={Colors.primary} />
              </View>
              <Text style={styles.linkLabel}>{link.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.copyright}>
          © 2026 Shifaa Health Technologies{'\n'}
          Made with ❤️ in Kuwait 🇰🇼
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 16, paddingHorizontal: Spacing.xl,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { ...Typography.h4, color: Colors.white },
  content: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 40 },
  brandCard: {
    borderRadius: BorderRadius.lg, padding: Spacing.xl,
    alignItems: 'center', gap: Spacing.md, overflow: 'hidden', ...Shadows.large,
  },
  brandBg: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.07)', top: -60, right: -40,
  },
  brandTagline: { ...Typography.bodyLarge, color: 'rgba(255,255,255,0.85)', letterSpacing: 0.5 },
  brandVersion: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.6)' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  statCard: {
    flex: 1, minWidth: '45%', backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, alignItems: 'center', gap: 4, ...Shadows.small,
  },
  statValue: { ...Typography.h3, color: Colors.primary },
  statLabel: { ...Typography.bodySmall, color: Colors.textSecondary, textAlign: 'center' },
  card: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, padding: Spacing.base, ...Shadows.small },
  cardTitle: { ...Typography.h5, color: Colors.textPrimary, marginBottom: Spacing.sm },
  cardText: { ...Typography.body, color: Colors.textSecondary, lineHeight: 24 },
  linksList: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, ...Shadows.small, overflow: 'hidden' },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.base },
  linkBorder: { borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  linkIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  linkLabel: { ...Typography.body, color: Colors.textPrimary, flex: 1 },
  copyright: { ...Typography.bodySmall, color: Colors.textMuted, textAlign: 'center', lineHeight: 22, marginTop: Spacing.md },
});
