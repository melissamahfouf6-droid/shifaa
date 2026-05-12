import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';

const faqs = [
  { q: 'How do I book an appointment?', a: 'Go to Home → tap a specialization or doctor → tap "Book Appointment" → select date, time, and type → confirm and pay.' },
  { q: 'Can I reschedule my appointment?', a: 'Yes. Go to Appointments → tap the appointment → tap "Reschedule" to choose a new time slot.' },
  { q: 'How do video consultations work?', a: 'Choose "Video Consultation" when booking. At appointment time, tap "Start Video Call" in your Appointments tab to connect with the doctor.' },
  { q: 'Is my medical data secure?', a: 'All data is encrypted with 256-bit SSL. We comply with Kuwait health data regulations and never share your data without consent.' },
  { q: 'How do I cancel an appointment?', a: 'Go to Appointments → tap the appointment → tap "Cancel". Refunds are processed within 3-5 business days.' },
  { q: 'What payment methods are accepted?', a: 'We accept Visa, Mastercard, KNET, Apple Pay, and Google Pay.' },
];

export const HelpScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>

        {/* Contact options */}
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <View style={styles.contactGrid}>
          {[
            { icon: 'chatbubble-ellipses', label: 'Live Chat', desc: 'Avg. 2 min reply', color: Colors.primary, action: () => {} },
            { icon: 'call', label: 'Call Us', desc: '+965 2222 0000', color: Colors.secondary, action: () => Linking.openURL('tel:+96522220000') },
            { icon: 'mail', label: 'Email', desc: 'support@shifaa.kw', color: Colors.accent, action: () => Linking.openURL('mailto:support@shifaa.kw') },
            { icon: 'logo-whatsapp', label: 'WhatsApp', desc: 'Chat on WhatsApp', color: '#25D366', action: () => {} },
          ].map(c => (
            <TouchableOpacity key={c.label} onPress={c.action} style={styles.contactCard} activeOpacity={0.8}>
              <View style={[styles.contactIcon, { backgroundColor: c.color + '18' }]}>
                <Ionicons name={c.icon as any} size={26} color={c.color} />
              </View>
              <Text style={styles.contactLabel}>{c.label}</Text>
              <Text style={styles.contactDesc}>{c.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQ */}
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        <View style={styles.faqList}>
          {faqs.map((faq, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setExpanded(expanded === i ? null : i)}
              style={[styles.faqItem, i < faqs.length - 1 && styles.faqBorder]}
              activeOpacity={0.7}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQuestion}>{faq.q}</Text>
                <Ionicons
                  name={expanded === i ? 'chevron-up' : 'chevron-down'}
                  size={18} color={Colors.textMuted}
                />
              </View>
              {expanded === i && (
                <Text style={styles.faqAnswer}>{faq.a}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Still need help? */}
        <View style={styles.stillNeedHelp}>
          <Ionicons name="help-buoy-outline" size={32} color={Colors.primary} />
          <Text style={styles.stillTitle}>Still need help?</Text>
          <Text style={styles.stillDesc}>Our support team is available Sun–Thu, 8AM–8PM Kuwait time.</Text>
          <TouchableOpacity style={styles.submitTicketBtn} activeOpacity={0.85}>
            <Text style={styles.submitTicketText}>Submit a Support Ticket</Text>
          </TouchableOpacity>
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
  content: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 40 },
  sectionTitle: { ...Typography.label, color: Colors.textSecondary, marginTop: Spacing.sm },
  contactGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  contactCard: {
    width: '47%', backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, alignItems: 'center', gap: 6, ...Shadows.small,
  },
  contactIcon: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  contactLabel: { ...Typography.label, color: Colors.textPrimary },
  contactDesc: { ...Typography.bodySmall, color: Colors.textSecondary, textAlign: 'center' },
  faqList: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, ...Shadows.small, overflow: 'hidden' },
  faqItem: { padding: Spacing.base },
  faqBorder: { borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: Spacing.sm },
  faqQuestion: { ...Typography.label, color: Colors.textPrimary, flex: 1, lineHeight: 22 },
  faqAnswer: { ...Typography.body, color: Colors.textSecondary, marginTop: Spacing.sm, lineHeight: 22 },
  stillNeedHelp: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md, padding: Spacing.xl,
    alignItems: 'center', gap: 8, ...Shadows.small,
  },
  stillTitle: { ...Typography.h4, color: Colors.textPrimary },
  stillDesc: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22 },
  submitTicketBtn: {
    marginTop: Spacing.sm, paddingHorizontal: Spacing.xl, paddingVertical: 12,
    borderRadius: BorderRadius.circle, backgroundColor: Colors.primary,
  },
  submitTicketText: { ...Typography.button, color: Colors.white },
});
