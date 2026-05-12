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

interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  bloodType: string;
  conditions: string[];
  medications: string[];
  nextAppointment: string | null;
  avatar: string;
  color: string;
}

const RELATIONS = [
  AR.father, AR.mother, AR.son, AR.daughter, AR.spouse, AR.other,
];

const AVATAR_COLORS = [Colors.primary, Colors.secondary, Colors.accent, '#F59E0B', '#EF4444', '#06B6D4'];

const INITIAL_FAMILY: FamilyMember[] = [
  {
    id: '1', name: 'خالد العتيبي', relation: AR.father, age: 58,
    bloodType: 'A+', conditions: ['ضغط الدم', 'السكري النوع 2'],
    medications: ['ميتفورمين', 'أملوديبين'], nextAppointment: '2026-05-15',
    avatar: 'خ', color: Colors.primary,
  },
  {
    id: '2', name: 'فاطمة العتيبي', relation: AR.mother, age: 54,
    bloodType: 'O+', conditions: ['هشاشة العظام'],
    medications: ['فيتامين د', 'كالسيوم'], nextAppointment: '2026-05-22',
    avatar: 'ف', color: Colors.accent,
  },
  {
    id: '3', name: 'يوسف العتيبي', relation: AR.son, age: 12,
    bloodType: 'B+', conditions: ['الربو الخفيف'],
    medications: ['سالبيوتامول (عند الحاجة)'], nextAppointment: null,
    avatar: 'ي', color: Colors.secondary,
  },
];

export const FamilyHealthScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [members, setMembers] = useState<FamilyMember[]>(INITIAL_FAMILY);
  const [selected, setSelected] = useState<FamilyMember | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRelation, setNewRelation] = useState('');
  const [newAge, setNewAge] = useState('');

  const addMember = () => {
    if (!newName || !newRelation || !newAge) return;
    const member: FamilyMember = {
      id: Date.now().toString(),
      name: newName,
      relation: newRelation,
      age: parseInt(newAge),
      bloodType: '—',
      conditions: [],
      medications: [],
      nextAppointment: null,
      avatar: newName[0],
      color: AVATAR_COLORS[members.length % AVATAR_COLORS.length],
    };
    setMembers(prev => [...prev, member]);
    setShowAdd(false);
    setNewName('');
    setNewRelation('');
    setNewAge('');
    Alert.alert('تمت الإضافة', `تم إضافة ${newName} إلى قائمة صحة الأسرة`);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#10B981', '#059669']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{AR.familyTitle}</Text>
        <TouchableOpacity onPress={() => setShowAdd(true)} style={styles.addBtn}>
          <Ionicons name="person-add" size={22} color={Colors.white} />
        </TouchableOpacity>
      </LinearGradient>

      {/* Summary stats */}
      <View style={styles.summaryBar}>
        <View style={styles.sumItem}>
          <Text style={styles.sumNum}>{members.length}</Text>
          <Text style={styles.sumLabel}>أفراد</Text>
        </View>
        <View style={styles.sumDiv} />
        <View style={styles.sumItem}>
          <Text style={styles.sumNum}>{members.filter(m => m.nextAppointment).length}</Text>
          <Text style={styles.sumLabel}>مواعيد قادمة</Text>
        </View>
        <View style={styles.sumDiv} />
        <View style={styles.sumItem}>
          <Text style={styles.sumNum}>{members.reduce((a, m) => a + m.conditions.length, 0)}</Text>
          <Text style={styles.sumLabel}>حالات صحية</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]} showsVerticalScrollIndicator={false}>
        {members.map(member => (
          <TouchableOpacity
            key={member.id}
            onPress={() => setSelected(member)}
            style={styles.memberCard}
            activeOpacity={0.85}
          >
            <View style={[styles.avatar, { backgroundColor: member.color }]}>
              <Text style={styles.avatarText}>{member.avatar}</Text>
            </View>
            <View style={styles.memberInfo}>
              <View style={styles.memberNameRow}>
                <Text style={styles.memberName}>{member.name}</Text>
                <View style={[styles.relationBadge, { backgroundColor: member.color + '18' }]}>
                  <Text style={[styles.relationText, { color: member.color }]}>{member.relation}</Text>
                </View>
              </View>
              <Text style={styles.memberAge}>{member.age} {AR.years} · فصيلة الدم: {member.bloodType}</Text>
              <View style={styles.memberStats}>
                {member.conditions.length > 0 && (
                  <View style={styles.statChip}>
                    <Ionicons name="medical-outline" size={11} color={Colors.error} />
                    <Text style={[styles.statChipText, { color: Colors.error }]}>{member.conditions.length} حالة</Text>
                  </View>
                )}
                {member.medications.length > 0 && (
                  <View style={styles.statChip}>
                    <Ionicons name="fitness-outline" size={11} color={Colors.warning} />
                    <Text style={[styles.statChipText, { color: Colors.warning }]}>{member.medications.length} دواء</Text>
                  </View>
                )}
                {member.nextAppointment && (
                  <View style={styles.statChip}>
                    <Ionicons name="calendar-outline" size={11} color={Colors.primary} />
                    <Text style={[styles.statChipText, { color: Colors.primary }]}>{member.nextAppointment}</Text>
                  </View>
                )}
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}

        <TouchableOpacity onPress={() => setShowAdd(true)} style={styles.addCard} activeOpacity={0.8}>
          <View style={styles.addCardIcon}>
            <Ionicons name="person-add-outline" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.addCardText}>{AR.addMember}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Member Detail Modal */}
      <Modal visible={!!selected} animationType="slide" presentationStyle="pageSheet">
        {selected && (
          <View style={styles.modal}>
            <LinearGradient colors={['#10B981', '#059669']} style={styles.modalHeaderGradient}>
              <TouchableOpacity onPress={() => setSelected(null)} style={styles.modalClose}>
                <Ionicons name="close" size={24} color={Colors.white} />
              </TouchableOpacity>
              <View style={[styles.modalAvatar, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Text style={styles.modalAvatarText}>{selected.avatar}</Text>
              </View>
              <Text style={styles.modalName}>{selected.name}</Text>
              <Text style={styles.modalRelation}>{selected.relation} · {selected.age} سنة</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.modalContent}>
              <View style={styles.detailGrid}>
                <View style={styles.detailItem}>
                  <Ionicons name="water-outline" size={20} color={Colors.error} />
                  <Text style={styles.detailLabel}>فصيلة الدم</Text>
                  <Text style={styles.detailValue}>{selected.bloodType}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar-outline" size={20} color={Colors.primary} />
                  <Text style={styles.detailLabel}>الموعد القادم</Text>
                  <Text style={styles.detailValue}>{selected.nextAppointment || 'لا يوجد'}</Text>
                </View>
              </View>

              <Text style={styles.detailSectionTitle}>الحالات الصحية</Text>
              <View style={styles.conditionsList}>
                {selected.conditions.length === 0 ? (
                  <Text style={styles.emptyText}>لا توجد حالات مسجلة</Text>
                ) : selected.conditions.map((c, i) => (
                  <View key={i} style={styles.conditionItem}>
                    <View style={styles.conditionDot} />
                    <Text style={styles.conditionText}>{c}</Text>
                  </View>
                ))}
              </View>

              <Text style={styles.detailSectionTitle}>الأدوية الحالية</Text>
              <View style={styles.conditionsList}>
                {selected.medications.length === 0 ? (
                  <Text style={styles.emptyText}>لا توجد أدوية مسجلة</Text>
                ) : selected.medications.map((m, i) => (
                  <View key={i} style={styles.conditionItem}>
                    <Ionicons name="fitness-outline" size={14} color={Colors.secondary} />
                    <Text style={styles.conditionText}>{m}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                onPress={() => { setSelected(null); navigation.navigate('DoctorsList', {}); }}
                style={styles.bookForBtn}
                activeOpacity={0.85}
              >
                <LinearGradient colors={['#10B981', '#059669']} style={styles.bookForBtnGrad}>
                  <Ionicons name="calendar" size={18} color={Colors.white} />
                  <Text style={styles.bookForBtnText}>احجز موعداً لـ {selected.name}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}
      </Modal>

      {/* Add Member Modal */}
      <Modal visible={showAdd} animationType="slide" presentationStyle="pageSheet">
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAdd(false)}>
              <Ionicons name="close" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.addModalTitle}>{AR.addMember}</Text>
            <TouchableOpacity onPress={addMember} disabled={!newName || !newRelation || !newAge}>
              <Text style={[styles.modalSave, (!newName || !newRelation || !newAge) && { color: Colors.textMuted }]}>
                إضافة
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView contentContainerStyle={styles.modalContent}>
            <Text style={styles.modalLabel}>الاسم الكامل</Text>
            <TextInput
              style={styles.textInput}
              placeholder="أدخل الاسم"
              value={newName}
              onChangeText={setNewName}
              textAlign="right"
              placeholderTextColor={Colors.textMuted}
            />
            <Text style={styles.modalLabel}>{AR.relation}</Text>
            <View style={styles.relationsGrid}>
              {RELATIONS.map(r => (
                <TouchableOpacity
                  key={r}
                  onPress={() => setNewRelation(r)}
                  style={[styles.relationChip, newRelation === r && styles.relationChipActive]}
                >
                  <Text style={[styles.relationChipText, newRelation === r && { color: Colors.primary }]}>{r}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.modalLabel}>{AR.age}</Text>
            <TextInput
              style={styles.textInput}
              placeholder="العمر بالسنوات"
              value={newAge}
              onChangeText={setNewAge}
              keyboardType="numeric"
              textAlign="right"
              placeholderTextColor={Colors.textMuted}
            />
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
  summaryBar: {
    flexDirection: 'row', backgroundColor: Colors.white,
    paddingVertical: Spacing.base, paddingHorizontal: Spacing.xl,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  sumItem: { flex: 1, alignItems: 'center' },
  sumNum: { ...Typography.h4, color: Colors.secondary },
  sumLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  sumDiv: { width: 1, backgroundColor: Colors.border, marginVertical: 4 },
  content: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 40 },
  memberCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  avatarText: { ...Typography.h4, color: Colors.white },
  memberInfo: { flex: 1, gap: 4 },
  memberNameRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  memberName: { ...Typography.h5, color: Colors.textPrimary },
  relationBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: BorderRadius.full },
  relationText: { ...Typography.caption, fontFamily: 'Tajawal_500Medium' },
  memberAge: { ...Typography.bodySmall, color: Colors.textSecondary },
  memberStats: { flexDirection: 'row', gap: Spacing.sm, flexWrap: 'wrap' },
  statChip: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: Colors.background, borderRadius: BorderRadius.full,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  statChipText: { fontSize: 11, fontFamily: 'Tajawal_500Medium' },
  addCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, borderWidth: 1.5, borderColor: Colors.primary,
    borderStyle: 'dashed', ...Shadows.small,
  },
  addCardIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  addCardText: { ...Typography.label, color: Colors.primary },
  modal: { flex: 1, backgroundColor: Colors.background },
  modalHeaderGradient: {
    paddingTop: 60, paddingBottom: Spacing.xl, paddingHorizontal: Spacing.xl,
    alignItems: 'center', gap: Spacing.sm,
  },
  modalClose: { position: 'absolute', top: 60, right: Spacing.xl },
  modalAvatar: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  modalAvatarText: { ...Typography.h2, color: Colors.white },
  modalName: { ...Typography.h3, color: Colors.white },
  modalRelation: { ...Typography.body, color: 'rgba(255,255,255,0.8)' },
  modalContent: { padding: Spacing.xl, gap: Spacing.md, paddingBottom: 40 },
  detailGrid: { flexDirection: 'row', gap: Spacing.md },
  detailItem: {
    flex: 1, backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, alignItems: 'center', gap: Spacing.sm, ...Shadows.small,
  },
  detailLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  detailValue: { ...Typography.h5, color: Colors.textPrimary },
  detailSectionTitle: { ...Typography.h5, color: Colors.textPrimary, marginTop: Spacing.sm },
  conditionsList: {
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, gap: Spacing.sm, ...Shadows.small,
  },
  emptyText: { ...Typography.body, color: Colors.textMuted, textAlign: 'center' },
  conditionItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  conditionDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.error },
  conditionText: { ...Typography.body, color: Colors.textPrimary },
  bookForBtn: { marginTop: Spacing.sm, borderRadius: BorderRadius.circle, overflow: 'hidden' },
  bookForBtnGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, height: 52 },
  bookForBtnText: { ...Typography.button, color: Colors.white },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: Spacing.xl, paddingTop: 60, backgroundColor: Colors.white,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  addModalTitle: { ...Typography.h4, color: Colors.textPrimary },
  modalSave: { ...Typography.button, color: Colors.secondary },
  modalLabel: { ...Typography.label, color: Colors.textSecondary },
  textInput: {
    height: 46, borderRadius: BorderRadius.md, backgroundColor: Colors.white,
    paddingHorizontal: Spacing.base, borderWidth: 1, borderColor: Colors.border,
    ...Typography.body, color: Colors.textPrimary,
  },
  relationsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  relationChip: {
    paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.circle, borderWidth: 1.5, borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  relationChipActive: { borderColor: Colors.secondary, backgroundColor: Colors.secondaryLight },
  relationChipText: { ...Typography.label, color: Colors.textSecondary },
});
