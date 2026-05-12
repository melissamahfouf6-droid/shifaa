import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { AR } from '../../constants/arabic';
import { BODY_PARTS, SYMPTOMS, CONDITIONS, ArabicSymptom, ArabicCondition } from '../../data/arabicMedical';

type Step = 'bodyPart' | 'symptoms' | 'severity' | 'result';

const SEVERITY_OPTIONS = [
  { value: 'mild', label: AR.mild, color: Colors.secondary, icon: 'sunny-outline' },
  { value: 'moderate', label: AR.moderate, color: Colors.warning, icon: 'partly-sunny-outline' },
  { value: 'severe', label: AR.severe, color: Colors.error, icon: 'thunderstorm-outline' },
];

const DURATION_OPTIONS = [
  { label: 'يوم واحد', value: 1 },
  { label: 'يومان', value: 2 },
  { label: '3 أيام', value: 3 },
  { label: 'أسبوع', value: 7 },
  { label: 'أسبوعان', value: 14 },
  { label: 'شهر فأكثر', value: 30 },
];

const URGENCY_CONFIG = {
  routine: { label: 'روتيني', color: Colors.secondary, icon: 'calendar-outline', bg: Colors.secondaryLight },
  soon: { label: 'قريباً', color: Colors.warning, icon: 'time-outline', bg: Colors.warningLight },
  urgent: { label: 'عاجل', color: Colors.error, icon: 'alert-circle-outline', bg: Colors.errorLight },
  emergency: { label: 'طوارئ', color: '#DC2626', icon: 'warning-outline', bg: '#FEE2E2' },
};

export const SymptomCheckerScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<Step>('bodyPart');
  const [selectedBodyPart, setSelectedBodyPart] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [severity, setSeverity] = useState<string | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [results, setResults] = useState<ArabicCondition[]>([]);

  const availableSymptoms = selectedBodyPart
    ? SYMPTOMS.filter(s => s.bodyPart === selectedBodyPart || selectedBodyPart === 'general')
    : SYMPTOMS;

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const analyze = () => {
    const matched = CONDITIONS.filter(c =>
      c.symptoms.some(s => selectedSymptoms.includes(s))
    ).sort((a, b) => {
      const urgencyOrder = { emergency: 0, urgent: 1, soon: 2, routine: 3 };
      return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
    });
    setResults(matched.slice(0, 4));
    setStep('result');
  };

  const reset = () => {
    setStep('bodyPart');
    setSelectedBodyPart(null);
    setSelectedSymptoms([]);
    setSeverity(null);
    setDuration(null);
    setResults([]);
  };

  const stepProgress = { bodyPart: 1, symptoms: 2, severity: 3, result: 4 };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{AR.symptomCheckerTitle}</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      {/* Progress bar */}
      {step !== 'result' && (
        <View style={styles.progressBar}>
          {[1, 2, 3].map(n => (
            <View
              key={n}
              style={[
                styles.progressStep,
                stepProgress[step] >= n && styles.progressStepActive,
              ]}
            />
          ))}
        </View>
      )}

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>

        {/* ── Step 1: Body Part ── */}
        {step === 'bodyPart' && (
          <>
            <Text style={styles.stepTitle}>{AR.selectBodyPart}</Text>
            <View style={styles.bodyGrid}>
              {BODY_PARTS.map(part => (
                <TouchableOpacity
                  key={part.id}
                  onPress={() => {
                    setSelectedBodyPart(part.id);
                    setStep('symptoms');
                  }}
                  style={[styles.bodyCard, selectedBodyPart === part.id && styles.bodyCardActive]}
                  activeOpacity={0.8}
                >
                  <Text style={styles.bodyIcon}>{part.icon}</Text>
                  <Text style={[styles.bodyLabel, selectedBodyPart === part.id && { color: Colors.primary }]}>
                    {part.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* ── Step 2: Symptoms ── */}
        {step === 'symptoms' && (
          <>
            <Text style={styles.stepTitle}>{AR.selectSymptoms}</Text>
            <Text style={styles.stepHint}>يمكنك اختيار أكثر من عرض</Text>
            <View style={styles.symptomsGrid}>
              {availableSymptoms.map(s => {
                const active = selectedSymptoms.includes(s.id);
                return (
                  <TouchableOpacity
                    key={s.id}
                    onPress={() => toggleSymptom(s.id)}
                    style={[styles.symptomChip, active && styles.symptomChipActive]}
                    activeOpacity={0.8}
                  >
                    {active && <Ionicons name="checkmark-circle" size={16} color={Colors.primary} />}
                    <Text style={[styles.symptomLabel, active && { color: Colors.primary, fontFamily: 'Tajawal_700Bold' }]}>
                      {s.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <View style={styles.navBtns}>
              <TouchableOpacity onPress={() => setStep('bodyPart')} style={styles.btnSecondary}>
                <Text style={styles.btnSecondaryText}>السابق</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setStep('severity')}
                style={[styles.btnPrimary, selectedSymptoms.length === 0 && styles.btnDisabled]}
                disabled={selectedSymptoms.length === 0}
              >
                <Text style={styles.btnPrimaryText}>التالي</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* ── Step 3: Severity & Duration ── */}
        {step === 'severity' && (
          <>
            <Text style={styles.stepTitle}>{AR.symptomSeverity}</Text>
            <View style={styles.severityRow}>
              {SEVERITY_OPTIONS.map(opt => (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => setSeverity(opt.value)}
                  style={[styles.severityCard, severity === opt.value && { borderColor: opt.color, backgroundColor: opt.color + '12' }]}
                  activeOpacity={0.8}
                >
                  <Ionicons name={opt.icon as any} size={28} color={opt.color} />
                  <Text style={[styles.severityLabel, { color: opt.color }]}>{opt.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.stepTitle, { marginTop: Spacing.lg }]}>{AR.symptomDuration}</Text>
            <View style={styles.durationGrid}>
              {DURATION_OPTIONS.map(opt => (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => setDuration(opt.value)}
                  style={[styles.durationChip, duration === opt.value && styles.durationChipActive]}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.durationLabel, duration === opt.value && { color: Colors.primary, fontFamily: 'Tajawal_700Bold' }]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.navBtns}>
              <TouchableOpacity onPress={() => setStep('symptoms')} style={styles.btnSecondary}>
                <Text style={styles.btnSecondaryText}>السابق</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={analyze}
                style={[styles.btnPrimary, (!severity || !duration) && styles.btnDisabled]}
                disabled={!severity || !duration}
              >
                <Ionicons name="analytics-outline" size={18} color={Colors.white} style={{ marginLeft: 6 }} />
                <Text style={styles.btnPrimaryText}>{AR.analyzeSymptoms}</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* ── Step 4: Results ── */}
        {step === 'result' && (
          <>
            <View style={styles.resultHeader}>
              <Ionicons name="analytics" size={36} color={Colors.primary} />
              <Text style={styles.resultTitle}>{AR.possibleConditions}</Text>
              <Text style={styles.resultSubtitle}>بناءً على {selectedSymptoms.length} أعراض محددة</Text>
            </View>

            {results.length === 0 ? (
              <View style={styles.noResults}>
                <Text style={styles.noResultsText}>لم نتمكن من تحديد حالة محددة. ننصح بزيارة الطبيب العام.</Text>
              </View>
            ) : (
              results.map((c, i) => {
                const urgencyInfo = URGENCY_CONFIG[c.urgency];
                return (
                  <View key={c.id} style={styles.conditionCard}>
                    <View style={styles.conditionHeader}>
                      <View style={[styles.urgencyBadge, { backgroundColor: urgencyInfo.bg }]}>
                        <Ionicons name={urgencyInfo.icon as any} size={14} color={urgencyInfo.color} />
                        <Text style={[styles.urgencyText, { color: urgencyInfo.color }]}>{urgencyInfo.label}</Text>
                      </View>
                      <Text style={styles.conditionNum}>#{i + 1}</Text>
                    </View>
                    <Text style={styles.conditionName}>{c.name}</Text>
                    <Text style={styles.conditionDesc}>{c.description}</Text>
                    <View style={styles.specialistRow}>
                      <Ionicons name="medical-outline" size={14} color={Colors.primary} />
                      <Text style={styles.specialistText}>{AR.recommendedSpecialist}: {c.specialist}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('DoctorsList')}
                      style={styles.bookBtn}
                      activeOpacity={0.85}
                    >
                      <Text style={styles.bookBtnText}>احجز موعداً</Text>
                    </TouchableOpacity>
                  </View>
                );
              })
            )}

            <View style={styles.disclaimer}>
              <Ionicons name="information-circle-outline" size={16} color={Colors.warning} />
              <Text style={styles.disclaimerText}>{AR.disclaimer}</Text>
            </View>

            <TouchableOpacity onPress={reset} style={styles.btnSecondary}>
              <Ionicons name="refresh-outline" size={18} color={Colors.primary} style={{ marginLeft: 6 }} />
              <Text style={styles.btnSecondaryText}>فحص جديد</Text>
            </TouchableOpacity>
          </>
        )}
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
  progressBar: { flexDirection: 'row', gap: Spacing.sm, padding: Spacing.base, backgroundColor: Colors.white },
  progressStep: { flex: 1, height: 4, borderRadius: 2, backgroundColor: Colors.border },
  progressStepActive: { backgroundColor: Colors.primary },
  content: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 40 },
  stepTitle: { ...Typography.h4, color: Colors.textPrimary, textAlign: 'right' },
  stepHint: { ...Typography.bodySmall, color: Colors.textSecondary, textAlign: 'right' },
  bodyGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  bodyCard: {
    width: '47%', backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, alignItems: 'center', gap: Spacing.sm,
    borderWidth: 2, borderColor: Colors.border, ...Shadows.small,
  },
  bodyCardActive: { borderColor: Colors.primary, backgroundColor: '#F0F9FF' },
  bodyIcon: { fontSize: 32 },
  bodyLabel: { ...Typography.label, color: Colors.textPrimary, textAlign: 'center' },
  symptomsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  symptomChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: Colors.white, borderRadius: BorderRadius.circle,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
    borderWidth: 1.5, borderColor: Colors.border, ...Shadows.small,
  },
  symptomChipActive: { borderColor: Colors.primary, backgroundColor: '#F0F9FF' },
  symptomLabel: { ...Typography.label, color: Colors.textPrimary },
  severityRow: { flexDirection: 'row', gap: Spacing.md },
  severityCard: {
    flex: 1, backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, alignItems: 'center', gap: Spacing.sm,
    borderWidth: 2, borderColor: Colors.border, ...Shadows.small,
  },
  severityLabel: { ...Typography.label },
  durationGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  durationChip: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.circle,
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
    borderWidth: 1.5, borderColor: Colors.border,
  },
  durationChipActive: { borderColor: Colors.primary, backgroundColor: '#F0F9FF' },
  durationLabel: { ...Typography.label, color: Colors.textPrimary },
  navBtns: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.md },
  btnPrimary: {
    flex: 1, height: 50, borderRadius: BorderRadius.circle, backgroundColor: Colors.primary,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
  },
  btnDisabled: { backgroundColor: Colors.border },
  btnPrimaryText: { ...Typography.button, color: Colors.white },
  btnSecondary: {
    flex: 1, height: 50, borderRadius: BorderRadius.circle,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    borderWidth: 1.5, borderColor: Colors.primary, backgroundColor: Colors.white,
  },
  btnSecondaryText: { ...Typography.button, color: Colors.primary },
  resultHeader: { alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.md },
  resultTitle: { ...Typography.h3, color: Colors.textPrimary },
  resultSubtitle: { ...Typography.body, color: Colors.textSecondary },
  noResults: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, padding: Spacing.lg, ...Shadows.small },
  noResultsText: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  conditionCard: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, gap: Spacing.sm, ...Shadows.small,
  },
  conditionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  urgencyBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: BorderRadius.circle,
  },
  urgencyText: { ...Typography.bodySmall, fontFamily: 'Tajawal_700Bold' },
  conditionNum: { ...Typography.bodySmall, color: Colors.textMuted },
  conditionName: { ...Typography.h5, color: Colors.textPrimary },
  conditionDesc: { ...Typography.body, color: Colors.textSecondary, lineHeight: 22 },
  specialistRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  specialistText: { ...Typography.bodySmall, color: Colors.primary, fontFamily: 'Tajawal_500Medium' },
  bookBtn: {
    height: 40, borderRadius: BorderRadius.circle, backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center', marginTop: 4,
  },
  bookBtnText: { ...Typography.buttonSmall, color: Colors.primaryDark },
  disclaimer: {
    flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start',
    backgroundColor: Colors.warningLight, borderRadius: BorderRadius.md, padding: Spacing.md,
  },
  disclaimerText: { ...Typography.bodySmall, color: Colors.textSecondary, flex: 1, lineHeight: 20 },
});
