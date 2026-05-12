import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';

const languages = [
  { code: 'en', label: 'English', native: 'English', flag: '🇬🇧' },
  { code: 'ar', label: 'Arabic', native: 'العربية', flag: '🇰🇼', rtl: true },
];

export const LanguageScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState('en');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Language / اللغة</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}>
        <Text style={styles.hint}>
          Select your preferred language. The app will update immediately.
        </Text>

        <View style={styles.langList}>
          {languages.map(lang => (
            <TouchableOpacity
              key={lang.code}
              onPress={() => setSelected(lang.code)}
              activeOpacity={0.8}
              style={[styles.langCard, selected === lang.code && styles.langCardActive]}
            >
              <Text style={styles.flag}>{lang.flag}</Text>
              <View style={styles.langInfo}>
                <Text style={[styles.langLabel, selected === lang.code && { color: Colors.primary }]}>
                  {lang.label}
                </Text>
                <Text style={[styles.langNative, lang.rtl && { textAlign: 'right' }]}>
                  {lang.native}
                </Text>
              </View>
              <View style={[styles.radioOuter, selected === lang.code && { borderColor: Colors.primary }]}>
                {selected === lang.code && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={18} color={Colors.primary} />
          <Text style={styles.infoText}>
            Arabic support includes full RTL layout. More languages coming soon.
          </Text>
        </View>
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
  content: { padding: Spacing.xl, gap: Spacing.md },
  hint: { ...Typography.body, color: Colors.textSecondary, lineHeight: 22 },
  langList: { gap: Spacing.md },
  langCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, borderWidth: 2, borderColor: Colors.border,
    ...Shadows.small,
  },
  langCardActive: { borderColor: Colors.primary, backgroundColor: '#F0F9FF' },
  flag: { fontSize: 32 },
  langInfo: { flex: 1 },
  langLabel: { ...Typography.h5, color: Colors.textPrimary },
  langNative: { ...Typography.body, color: Colors.textSecondary, marginTop: 2 },
  radioOuter: {
    width: 22, height: 22, borderRadius: 11, borderWidth: 2,
    borderColor: Colors.border, alignItems: 'center', justifyContent: 'center',
  },
  radioInner: { width: 11, height: 11, borderRadius: 6, backgroundColor: Colors.primary },
  infoBox: {
    flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start',
    backgroundColor: Colors.primaryLight, borderRadius: BorderRadius.md, padding: Spacing.md,
  },
  infoText: { ...Typography.body, color: Colors.primaryDark, flex: 1, lineHeight: 22 },
});
