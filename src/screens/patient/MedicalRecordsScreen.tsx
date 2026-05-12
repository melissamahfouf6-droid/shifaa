import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTabScrollPadding } from '../../utils/layout';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { mockMedicalRecords } from '../../data/mockData';
import { MedicalRecord } from '../../types';
import { format, parseISO } from 'date-fns';
import { EmptyState } from '../../components/common/EmptyState';

const tabs = ['All', 'Lab Results', 'Prescriptions', 'Imaging', 'Reports'];

const typeConfig: Record<string, { icon: string; color: string; bg: string; label: string }> = {
  lab_result: { icon: 'flask-outline', color: '#3B82F6', bg: '#DBEAFE', label: 'Lab Result' },
  prescription: { icon: 'document-text-outline', color: '#10B981', bg: '#D1FAE5', label: 'Prescription' },
  imaging: { icon: 'scan-outline', color: '#8B5CF6', bg: '#EDE9FE', label: 'Imaging' },
  report: { icon: 'clipboard-outline', color: '#F59E0B', bg: '#FEF3C7', label: 'Report' },
};

export const MedicalRecordsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const tabScrollPad = useTabScrollPadding();
  const [activeTab, setActiveTab] = useState(0);

  const filtered = mockMedicalRecords.filter((r) => {
    if (activeTab === 0) return true;
    if (activeTab === 1) return r.type === 'lab_result';
    if (activeTab === 2) return r.type === 'prescription';
    if (activeTab === 3) return r.type === 'imaging';
    return r.type === 'report';
  });

  const formatDate = (d: string) => { try { return format(parseISO(d), 'MMM d, yyyy'); } catch { return d; } };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.headerTitle}>Medical Records</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="search-outline" size={20} color={Colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="add-outline" size={22} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Health summary card */}
      <View style={styles.summaryWrapper}>
        <LinearGradient colors={['#0EA5E9', '#8B5CF6']} style={styles.summaryCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
          <View style={styles.summaryBg} />
          <View style={styles.summaryLeft}>
            <Text style={styles.summaryLabel}>Health Summary</Text>
            <Text style={styles.summaryTitle}>Sarah Johnson</Text>
            <View style={styles.summaryStats}>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatVal}>A+</Text>
                <Text style={styles.summaryStatLbl}>Blood Type</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatVal}>4</Text>
                <Text style={styles.summaryStatLbl}>Records</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatVal}>2</Text>
                <Text style={styles.summaryStatLbl}>Allergies</Text>
              </View>
            </View>
          </View>
          <View style={styles.summaryIconRight}>
            <Ionicons name="heart-circle" size={64} color="rgba(255,255,255,0.2)" />
          </View>
        </LinearGradient>
      </View>

      {/* Filter tabs */}
      <View style={styles.tabsScroll}>
        {tabs.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(i)}
            style={[styles.tabChip, activeTab === i && styles.tabChipActive]}
          >
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: tabScrollPad }]}
        renderItem={({ item }) => {
          const config = typeConfig[item.type];
          return (
            <TouchableOpacity style={styles.recordCard} activeOpacity={0.85}>
              <View style={[styles.recordIcon, { backgroundColor: config.bg }]}>
                <Ionicons name={config.icon as any} size={24} color={config.color} />
              </View>
              <View style={styles.recordInfo}>
                <Text style={styles.recordTitle}>{item.title}</Text>
                <Text style={styles.recordDoctor}>{item.doctorName}</Text>
                <View style={styles.recordMeta}>
                  <Text style={[styles.recordType, { color: config.color }]}>{config.label}</Text>
                  <View style={styles.metaDot} />
                  <Text style={styles.recordDate}>{formatDate(item.date)}</Text>
                </View>
                {item.notes && <Text style={styles.recordNotes} numberOfLines={2}>{item.notes}</Text>}
              </View>
              <TouchableOpacity style={styles.downloadBtn}>
                <Ionicons name="download-outline" size={20} color={Colors.primary} />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            icon="folder-open-outline"
            title="لا توجد سجلات"
            subtitle="ستظهر سجلاتك الطبية هنا بعد زياراتك للأطباء"
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 16, paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.white, ...Shadows.small,
  },
  headerTitle: { ...Typography.h3, color: Colors.textPrimary },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  summaryWrapper: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.lg },
  summaryCard: {
    borderRadius: BorderRadius.md, padding: Spacing.base,
    flexDirection: 'row', alignItems: 'center',
    overflow: 'hidden', ...Shadows.primary,
  },
  summaryBg: {
    position: 'absolute', width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.08)', top: -30, right: 60,
  },
  summaryLeft: { flex: 1 },
  summaryLabel: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.75)' },
  summaryTitle: { ...Typography.h4, color: Colors.white, marginTop: 2 },
  summaryStats: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 },
  summaryStat: { alignItems: 'center' },
  summaryStatVal: { ...Typography.h4, color: Colors.white },
  summaryStatLbl: { ...Typography.caption, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  summaryDivider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.3)' },
  summaryIconRight: { opacity: 0.4 },
  tabsScroll: {
    flexDirection: 'row', paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, gap: 8,
    flexWrap: 'nowrap',
  },
  tabChip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: BorderRadius.circle,
    borderWidth: 1.5, borderColor: Colors.border, backgroundColor: Colors.white,
  },
  tabChipActive: { backgroundColor: Colors.primaryLight, borderColor: Colors.primary },
  tabText: { ...Typography.bodySmall, color: Colors.textSecondary, fontWeight: '500' },
  tabTextActive: { color: Colors.primaryDark },
  list: { padding: Spacing.xl, paddingTop: 0, gap: Spacing.md },
  recordCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  recordIcon: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  recordInfo: { flex: 1 },
  recordTitle: { ...Typography.label, color: Colors.textPrimary },
  recordDoctor: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 2 },
  recordMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  recordType: { ...Typography.caption, fontWeight: '600' },
  metaDot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: Colors.textMuted },
  recordDate: { ...Typography.caption, color: Colors.textMuted },
  recordNotes: { ...Typography.bodySmall, color: Colors.textSecondary, marginTop: 4, lineHeight: 18 },
  downloadBtn: {
    width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  emptyState: { alignItems: 'center', paddingTop: 60, gap: 8 },
  emptyTitle: { ...Typography.h4, color: Colors.textPrimary },
  emptySubtitle: { ...Typography.body, color: Colors.textSecondary },
});
