import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';

const privacySettings = [
  { id: 'profile_visible', label: 'Profile Visibility', desc: 'Allow doctors to view your profile', defaultOn: true },
  { id: 'share_records', label: 'Share Medical Records', desc: 'Allow doctors to access your records', defaultOn: true },
  { id: 'analytics', label: 'Usage Analytics', desc: 'Help us improve with anonymous data', defaultOn: false },
  { id: 'marketing', label: 'Marketing Emails', desc: 'Receive health tips and offers', defaultOn: false },
  { id: 'location', label: 'Location Access', desc: 'Find nearby clinics and doctors', defaultOn: true },
];

export const PrivacyScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [settings, setSettings] = useState<Record<string, boolean>>(
    Object.fromEntries(privacySettings.map(s => [s.id, s.defaultOn]))
  );

  const toggle = (id: string) => setSettings(s => ({ ...s, [id]: !s[id] }));

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy & Security</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>

        {/* Security section */}
        <Text style={styles.sectionTitle}>Account Security</Text>
        <View style={styles.card}>
          {[
            { icon: 'lock-closed-outline', label: 'Change Password', color: Colors.primary },
            { icon: 'finger-print-outline', label: 'Biometric Login', color: Colors.secondary },
            { icon: 'phone-portrait-outline', label: 'Two-Factor Authentication', color: Colors.accent },
            { icon: 'key-outline', label: 'Active Sessions', color: Colors.warning },
          ].map((item, i, arr) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.securityRow, i < arr.length - 1 && styles.rowBorder]}
              activeOpacity={0.7}
            >
              <View style={[styles.secIcon, { backgroundColor: item.color + '18' }]}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text style={styles.secLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Privacy toggles */}
        <Text style={styles.sectionTitle}>Privacy Preferences</Text>
        <View style={styles.card}>
          {privacySettings.map((setting, i) => (
            <View
              key={setting.id}
              style={[styles.toggleRow, i < privacySettings.length - 1 && styles.rowBorder]}
            >
              <View style={styles.toggleInfo}>
                <Text style={styles.toggleLabel}>{setting.label}</Text>
                <Text style={styles.toggleDesc}>{setting.desc}</Text>
              </View>
              <Switch
                value={settings[setting.id]}
                onValueChange={() => toggle(setting.id)}
                trackColor={{ false: Colors.border, true: Colors.primaryLight }}
                thumbColor={settings[setting.id] ? Colors.primary : Colors.textMuted}
              />
            </View>
          ))}
        </View>

        {/* Danger zone */}
        <Text style={styles.sectionTitle}>Data Management</Text>
        <View style={styles.card}>
          <TouchableOpacity style={[styles.securityRow, styles.rowBorder]} activeOpacity={0.7}>
            <View style={[styles.secIcon, { backgroundColor: Colors.primaryLight }]}>
              <Ionicons name="download-outline" size={20} color={Colors.primary} />
            </View>
            <Text style={styles.secLabel}>Download My Data</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.securityRow} activeOpacity={0.7}>
            <View style={[styles.secIcon, { backgroundColor: Colors.errorLight }]}>
              <Ionicons name="trash-outline" size={20} color={Colors.error} />
            </View>
            <Text style={[styles.secLabel, { color: Colors.error }]}>Delete Account</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>

        <Text style={styles.footerNote}>
          Last updated: May 2026 · Read our full{' '}
          <Text style={styles.footerLink}>Privacy Policy</Text>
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
  sectionTitle: { ...Typography.label, color: Colors.textSecondary, marginTop: Spacing.sm },
  card: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, ...Shadows.small, overflow: 'hidden' },
  securityRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.base },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  secIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  secLabel: { ...Typography.body, color: Colors.textPrimary, flex: 1 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', padding: Spacing.base, gap: Spacing.md },
  toggleInfo: { flex: 1 },
  toggleLabel: { ...Typography.label, color: Colors.textPrimary },
  toggleDesc: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 2 },
  footerNote: { ...Typography.bodySmall, color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.md },
  footerLink: { color: Colors.primary, fontWeight: '600' },
});
