import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, Modal, TextInput, Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { AR } from '../../constants/arabic';
import { MEDICATIONS } from '../../data/arabicMedical';

interface TrackedMedication {
  id: string;
  nameAr: string;
  nameEn: string;
  dose: string;
  frequency: string;
  times: string[];
  startDate: string;
  active: boolean;
  takenToday: boolean;
  color: string;
}

const COLORS = [Colors.primary, Colors.secondary, Colors.accent, '#F59E0B', '#EF4444', '#06B6D4'];

const FREQUENCIES = [
  { id: 'daily', label: AR.daily, times: ['08:00'] },
  { id: 'twice', label: AR.twiceDaily, times: ['08:00', '20:00'] },
  { id: 'three', label: AR.threeTimesDaily, times: ['08:00', '14:00', '20:00'] },
  { id: 'weekly', label: AR.weekly, times: ['08:00'] },
  { id: 'asneeded', label: AR.asNeeded, times: [] },
];

const INITIAL_MEDS: TrackedMedication[] = [
  { id: '1', nameAr: 'باراسيتامول', nameEn: 'Paracetamol', dose: '500mg', frequency: AR.twiceDaily, times: ['08:00', '20:00'], startDate: '2026-05-01', active: true, takenToday: true, color: Colors.primary },
  { id: '2', nameAr: 'ميتفورمين', nameEn: 'Metformin', dose: '1000mg', frequency: AR.daily, times: ['08:00'], startDate: '2026-04-15', active: true, takenToday: false, color: Colors.secondary },
  { id: '3', nameAr: 'فيتامين د', nameEn: 'Vitamin D3', dose: '2000 IU', frequency: AR.daily, times: ['08:00'], startDate: '2026-03-01', active: true, takenToday: false, color: Colors.accent },
];

const TODAY_SCHEDULE = [
  { time: '08:00', meds: ['باراسيتامول', 'ميتفورمين', 'فيتامين د'], done: true },
  { time: '14:00', meds: ['باراسيتامول'], done: false },
  { time: '20:00', meds: ['باراسيتامول'], done: false },
];

export const MedicationTrackerScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [meds, setMeds] = useState<TrackedMedication[]>(INITIAL_MEDS);
  const [showAdd, setShowAdd] = useState(false);
  const [tab, setTab] = useState<'schedule' | 'meds'>('schedule');
  const [searchMed, setSearchMed] = useState('');
  const [selectedMed, setSelectedMed] = useState<string | null>(null);
  const [selectedDose, setSelectedDose] = useState<string | null>(null);
  const [selectedFreq, setSelectedFreq] = useState<string | null>(null);

  const filteredMeds = MEDICATIONS.filter(m =>
    m.nameAr.includes(searchMed) || m.nameEn.toLowerCase().includes(searchMed.toLowerCase())
  );

  const markTaken = (id: string) => {
    setMeds(prev => prev.map(m => m.id === id ? { ...m, takenToday: true } : m));
    Alert.alert('تم التسجيل ✓', 'تم تسجيل تناول الدواء بنجاح');
  };

  const addMedication = () => {
    if (!selectedMed || !selectedDose || !selectedFreq) return;
    const medInfo = MEDICATIONS.find(m => m.id === selectedMed)!;
    const freqInfo = FREQUENCIES.find(f => f.id === selectedFreq)!;
    const newMed: TrackedMedication = {
      id: Date.now().toString(),
      nameAr: medInfo.nameAr,
      nameEn: medInfo.nameEn,
      dose: selectedDose,
      frequency: freqInfo.label,
      times: freqInfo.times,
      startDate: new Date().toISOString().split('T')[0],
      active: true,
      takenToday: false,
      color: COLORS[meds.length % COLORS.length],
    };
    setMeds(prev => [...prev, newMed]);
    setShowAdd(false);
    setSelectedMed(null);
    setSelectedDose(null);
    setSelectedFreq(null);
    Alert.alert('تمت الإضافة', `تم إضافة ${medInfo.nameAr} إلى قائمة أدويتك`);
  };

  const completedToday = meds.filter(m => m.takenToday).length;
  const adherenceRate = Math.round((completedToday / meds.length) * 100);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0EA5E9', '#0284C7']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{AR.medicationTitle}</Text>
        <TouchableOpacity onPress={() => setShowAdd(true)} style={styles.addBtn}>
          <Ionicons name="add" size={24} color={Colors.white} />
        </TouchableOpacity>
      </LinearGradient>

      {/* Today's progress card */}
      <LinearGradient colors={['#0284C7', '#0369A1']} style={styles.progressCard}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressTitle}>التزامك اليوم</Text>
          <Text style={styles.progressSub}>{completedToday} من {meds.length} أدوية</Text>
        </View>
        <View style={styles.progressCircle}>
          <Text style={styles.progressPercent}>{adherenceRate}%</Text>
          <Text style={styles.progressLabel}>ممتاز</Text>
        </View>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          onPress={() => setTab('schedule')}
          style={[styles.tab, tab === 'schedule' && styles.tabActive]}
        >
          <Text style={[styles.tabText, tab === 'schedule' && styles.tabTextActive]}>جدول اليوم</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setTab('meds')}
          style={[styles.tab, tab === 'meds' && styles.tabActive]}
        >
          <Text style={[styles.tabText, tab === 'meds' && styles.tabTextActive]}>أدويتي</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>
        {tab === 'schedule' && (
          <>
            {TODAY_SCHEDULE.map((slot, i) => (
              <View key={i} style={[styles.scheduleCard, slot.done && styles.scheduleCardDone]}>
                <View style={[styles.timeBox, { backgroundColor: slot.done ? Colors.secondaryLight : Colors.primaryLight }]}>
                  <Ionicons
                    name={slot.done ? 'checkmark-circle' : 'time-outline'}
                    size={20}
                    color={slot.done ? Colors.secondary : Colors.primary}
                  />
                  <Text style={[styles.timeText, { color: slot.done ? Colors.secondary : Colors.primary }]}>
                    {slot.time}
                  </Text>
                </View>
                <View style={styles.medsList}>
                  {slot.meds.map(m => (
                    <Text key={m} style={styles.schedMedName}>{m}</Text>
                  ))}
                </View>
                {!slot.done && (
                  <TouchableOpacity style={styles.takenBtn} activeOpacity={0.8}>
                    <Text style={styles.takenBtnText}>تم</Text>
                  </TouchableOpacity>
                )}
                {slot.done && (
                  <View style={styles.doneTag}>
                    <Text style={styles.doneTagText}>تم ✓</Text>
                  </View>
                )}
              </View>
            ))}
          </>
        )}

        {tab === 'meds' && (
          <>
            {meds.map(med => (
              <View key={med.id} style={styles.medCard}>
                <View style={[styles.medColorDot, { backgroundColor: med.color }]} />
                <View style={styles.medInfo}>
                  <View style={styles.medNameRow}>
                    <Text style={styles.medNameAr}>{med.nameAr}</Text>
                    <Text style={styles.medNameEn}>{med.nameEn}</Text>
                  </View>
                  <View style={styles.medDetails}>
                    <View style={styles.medChip}>
                      <Ionicons name="fitness-outline" size={12} color={Colors.textSecondary} />
                      <Text style={styles.medChipText}>{med.dose}</Text>
                    </View>
                    <View style={styles.medChip}>
                      <Ionicons name="refresh-outline" size={12} color={Colors.textSecondary} />
                      <Text style={styles.medChipText}>{med.frequency}</Text>
                    </View>
                  </View>
                  <Text style={styles.medStartDate}>بداية: {med.startDate}</Text>
                </View>
                {med.takenToday ? (
                  <View style={styles.takenBadge}>
                    <Ionicons name="checkmark-circle" size={22} color={Colors.secondary} />
                  </View>
                ) : (
                  <TouchableOpacity onPress={() => markTaken(med.id)} style={styles.takeMedBtn} activeOpacity={0.8}>
                    <Text style={styles.takeMedBtnText}>تناول</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </>
        )}
      </ScrollView>

      {/* Add Medication Modal */}
      <Modal visible={showAdd} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAdd(false)}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{AR.addMedication}</Text>
            <TouchableOpacity
              onPress={addMedication}
              disabled={!selectedMed || !selectedDose || !selectedFreq}
            >
              <Text style={[styles.modalSave, (!selectedMed || !selectedDose || !selectedFreq) && { color: Colors.textMuted }]}>
                حفظ
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.modalContent}>
            <Text style={styles.modalLabel}>{AR.medicationName}</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="ابحث عن الدواء..."
              placeholderTextColor={Colors.textMuted}
              value={searchMed}
              onChangeText={setSearchMed}
              textAlign="right"
            />
            <View style={styles.medSelectList}>
              {filteredMeds.slice(0, 8).map(med => (
                <TouchableOpacity
                  key={med.id}
                  onPress={() => {
                    setSelectedMed(med.id);
                    setSelectedDose(med.commonDoses[0]);
                  }}
                  style={[styles.medSelectItem, selectedMed === med.id && styles.medSelectItemActive]}
                >
                  <Text style={[styles.medSelectName, selectedMed === med.id && { color: Colors.primary }]}>
                    {med.nameAr}
                  </Text>
                  <Text style={styles.medSelectNameEn}>{med.nameEn} · {med.category}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {selectedMed && (
              <>
                <Text style={styles.modalLabel}>{AR.dosage}</Text>
                <View style={styles.chipRow}>
                  {MEDICATIONS.find(m => m.id === selectedMed)?.commonDoses.map(d => (
                    <TouchableOpacity
                      key={d}
                      onPress={() => setSelectedDose(d)}
                      style={[styles.chip, selectedDose === d && styles.chipActive]}
                    >
                      <Text style={[styles.chipText, selectedDose === d && { color: Colors.primary }]}>{d}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <Text style={styles.modalLabel}>{AR.frequency}</Text>
                <View style={styles.freqList}>
                  {FREQUENCIES.map(f => (
                    <TouchableOpacity
                      key={f.id}
                      onPress={() => setSelectedFreq(f.id)}
                      style={[styles.freqItem, selectedFreq === f.id && styles.freqItemActive]}
                    >
                      <Text style={[styles.freqText, selectedFreq === f.id && { color: Colors.primary, fontFamily: 'Tajawal_700Bold' }]}>
                        {f.label}
                      </Text>
                      {selectedFreq === f.id && <Ionicons name="checkmark-circle" size={20} color={Colors.primary} />}
                    </TouchableOpacity>
                  ))}
                </View>

                {/* Side effects info */}
                <View style={styles.sideEffectsBox}>
                  <Text style={styles.sideEffectsTitle}>آثار جانبية محتملة:</Text>
                  {MEDICATIONS.find(m => m.id === selectedMed)?.sideEffects.map((se, i) => (
                    <Text key={i} style={styles.sideEffectItem}>• {se}</Text>
                  ))}
                </View>
              </>
            )}
          </ScrollView>
        </View>
      </Modal>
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
  addBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { ...Typography.h4, color: Colors.white },
  progressCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.lg,
  },
  progressInfo: { gap: 4 },
  progressTitle: { ...Typography.h5, color: Colors.white },
  progressSub: { ...Typography.body, color: 'rgba(255,255,255,0.8)' },
  progressCircle: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)',
  },
  progressPercent: { ...Typography.h4, color: Colors.white },
  progressLabel: { ...Typography.caption, color: 'rgba(255,255,255,0.8)' },
  tabs: {
    flexDirection: 'row', backgroundColor: Colors.white,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  tab: { flex: 1, paddingVertical: Spacing.base, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: Colors.primary },
  tabText: { ...Typography.label, color: Colors.textMuted },
  tabTextActive: { color: Colors.primary },
  content: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 40 },
  scheduleCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  scheduleCardDone: { opacity: 0.7 },
  timeBox: {
    alignItems: 'center', gap: 4, borderRadius: BorderRadius.md,
    padding: Spacing.sm, minWidth: 60,
  },
  timeText: { ...Typography.bodySmall, fontFamily: 'Tajawal_700Bold' },
  medsList: { flex: 1, gap: 2 },
  schedMedName: { ...Typography.bodySmall, color: Colors.textPrimary },
  takenBtn: {
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.circle, backgroundColor: Colors.primary,
  },
  takenBtnText: { ...Typography.buttonSmall, color: Colors.white },
  doneTag: { paddingHorizontal: Spacing.md },
  doneTagText: { ...Typography.bodySmall, color: Colors.secondary, fontFamily: 'Tajawal_700Bold' },
  medCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  medColorDot: { width: 12, height: 40, borderRadius: 6 },
  medInfo: { flex: 1, gap: 4 },
  medNameRow: { flexDirection: 'row', alignItems: 'baseline', gap: Spacing.sm },
  medNameAr: { ...Typography.h5, color: Colors.textPrimary },
  medNameEn: { ...Typography.bodySmall, color: Colors.textSecondary },
  medDetails: { flexDirection: 'row', gap: Spacing.sm },
  medChip: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: Colors.background, borderRadius: BorderRadius.full,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  medChipText: { ...Typography.caption, color: Colors.textSecondary },
  medStartDate: { ...Typography.caption, color: Colors.textMuted },
  takenBadge: { alignItems: 'center', justifyContent: 'center' },
  takeMedBtn: {
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.circle, backgroundColor: Colors.primaryLight,
  },
  takeMedBtnText: { ...Typography.buttonSmall, color: Colors.primaryDark },
  modal: { flex: 1, backgroundColor: Colors.background },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: Spacing.xl, paddingTop: 60, backgroundColor: Colors.white,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  modalTitle: { ...Typography.h4, color: Colors.textPrimary },
  modalSave: { ...Typography.button, color: Colors.primary },
  modalContent: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 40 },
  modalLabel: { ...Typography.label, color: Colors.textSecondary },
  searchInput: {
    height: 46, borderRadius: BorderRadius.md, backgroundColor: Colors.white,
    paddingHorizontal: Spacing.base, borderWidth: 1, borderColor: Colors.border,
    ...Typography.body, color: Colors.textPrimary,
  },
  medSelectList: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, ...Shadows.small, overflow: 'hidden' },
  medSelectItem: { padding: Spacing.base, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  medSelectItemActive: { backgroundColor: '#F0F9FF' },
  medSelectName: { ...Typography.label, color: Colors.textPrimary },
  medSelectNameEn: { ...Typography.bodySmall, color: Colors.textSecondary },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: {
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.circle, borderWidth: 1.5, borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  chipActive: { borderColor: Colors.primary, backgroundColor: '#F0F9FF' },
  chipText: { ...Typography.label, color: Colors.textSecondary },
  freqList: { backgroundColor: Colors.white, borderRadius: BorderRadius.md, ...Shadows.small, overflow: 'hidden' },
  freqItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: Spacing.base, borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  freqItemActive: { backgroundColor: '#F0F9FF' },
  freqText: { ...Typography.label, color: Colors.textPrimary },
  sideEffectsBox: {
    backgroundColor: Colors.warningLight, borderRadius: BorderRadius.md, padding: Spacing.base, gap: 4,
  },
  sideEffectsTitle: { ...Typography.label, color: Colors.textPrimary, marginBottom: 4 },
  sideEffectItem: { ...Typography.bodySmall, color: Colors.textSecondary },
});
