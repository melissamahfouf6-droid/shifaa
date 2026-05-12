import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, StatusBar, ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PatientStackParamList, Doctor } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { mockDoctors } from '../../data/mockData';
import { DoctorCard } from '../../components/doctor/DoctorCard';
import { DoctorCardSkeleton } from '../../components/common/SkeletonLoader';
import { EmptyState } from '../../components/common/EmptyState';

type Nav = NativeStackNavigationProp<PatientStackParamList>;
type Route = RouteProp<PatientStackParamList, 'DoctorsList'>;

const filterChips = ['All', 'Available Today', '4.5+ Rating', 'Video', 'In-Person'];
const sortOptions = ['Top Rated', 'Most Reviews', 'Lowest Fee', 'Most Experienced'];

export const DoctorsListScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { specialization, title } = route.params || {};

  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSort, setActiveSort] = useState('Top Rated');
  const [showSort, setShowSort] = useState(false);
  const [loading] = useState(false);

  const filtered = useMemo(() => {
    let docs = specialization
      ? mockDoctors.filter((d) => d.specialization === specialization)
      : [...mockDoctors];

    if (search.trim()) {
      const q = search.toLowerCase();
      docs = docs.filter(
        (d) =>
          d.firstName.toLowerCase().includes(q) ||
          d.lastName.toLowerCase().includes(q) ||
          d.specialization.toLowerCase().includes(q)
      );
    }

    if (activeFilter === 'Available Today') docs = docs.filter((d) => d.isAvailableToday);
    if (activeFilter === '4.5+ Rating') docs = docs.filter((d) => d.rating >= 4.5);
    if (activeFilter === 'Video') docs = docs.filter((d) => d.consultationFee > 0);
    if (activeFilter === 'In-Person') docs = docs.filter((d) => !d.isAvailableToday);

    if (activeSort === 'Top Rated') docs.sort((a, b) => b.rating - a.rating);
    if (activeSort === 'Most Reviews') docs.sort((a, b) => b.reviewCount - a.reviewCount);
    if (activeSort === 'Lowest Fee') docs.sort((a, b) => a.consultationFee - b.consultationFee);
    if (activeSort === 'Most Experienced') docs.sort((a, b) => b.yearsOfExperience - a.yearsOfExperience);

    return docs;
  }, [search, activeFilter, activeSort, specialization]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title || 'Find Doctors'}</Text>
        <TouchableOpacity onPress={() => setShowSort(!showSort)} style={styles.sortBtn}>
          <Ionicons name="funnel-outline" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Sort dropdown */}
      {showSort && (
        <View style={styles.sortDropdown}>
          <Text style={styles.sortTitle}>Sort By</Text>
          {sortOptions.map((opt) => (
            <TouchableOpacity
              key={opt}
              onPress={() => { setActiveSort(opt); setShowSort(false); }}
              style={styles.sortOption}
            >
              <Text style={[styles.sortOptionText, activeSort === opt && { color: Colors.primary }]}>
                {opt}
              </Text>
              {activeSort === opt && <Ionicons name="checkmark" size={16} color={Colors.primary} />}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or specialization..."
            placeholderTextColor={Colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersScroll}
        contentContainerStyle={styles.filtersContent}
      >
        {filterChips.map((chip) => (
          <TouchableOpacity
            key={chip}
            onPress={() => setActiveFilter(chip)}
            style={[styles.filterChip, activeFilter === chip && styles.filterChipActive]}
          >
            <Text style={[styles.filterChipText, activeFilter === chip && styles.filterChipTextActive]}>
              {chip}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results count */}
      <View style={styles.resultsRow}>
        <Text style={styles.resultsText}>
          <Text style={styles.resultsCount}>{filtered.length}</Text> doctors found
        </Text>
        <Text style={styles.sortLabel}>Sorted by: <Text style={{ color: Colors.primary }}>{activeSort}</Text></Text>
      </View>

      {/* List */}
      {loading ? (
        <View style={styles.listContent}>
          {[1, 2, 3].map((i) => <DoctorCardSkeleton key={i} />)}
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.listContent, { paddingBottom: insets.bottom + 24 }]}
          renderItem={({ item }) => (
            <DoctorCard
              doctor={item}
              onPress={() => navigation.navigate('DoctorProfile', { doctor: item })}
              onBook={() => navigation.navigate('BookAppointment', { doctor: item })}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title="لا يوجد أطباء مطابقون"
              subtitle="جرّب تعديل البحث أو تغيير التخصص"
              actionLabel="مسح الفلاتر"
              onAction={() => { setSearch(''); setActiveFilter('All'); }}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', paddingBottom: 12, paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.white,
    ...Shadows.small,
    gap: 12,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { ...Typography.h4, color: Colors.textPrimary, flex: 1 },
  sortBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  sortDropdown: {
    backgroundColor: Colors.white, marginHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md, padding: Spacing.base,
    ...Shadows.medium, zIndex: 100,
  },
  sortTitle: { ...Typography.label, color: Colors.textSecondary, marginBottom: Spacing.sm },
  sortOption: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  sortOptionText: { ...Typography.body, color: Colors.textPrimary },
  searchContainer: { paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md, backgroundColor: Colors.white },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.background, borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.base, height: 44, gap: 8,
    borderWidth: 1, borderColor: Colors.border,
  },
  searchInput: { ...Typography.body, color: Colors.textPrimary, flex: 1 },
  filtersScroll: { backgroundColor: Colors.white, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  filtersContent: { paddingHorizontal: Spacing.xl, paddingBottom: Spacing.md, gap: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 7,
    borderRadius: BorderRadius.circle,
    borderWidth: 1.5, borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  filterChipActive: { backgroundColor: Colors.primaryLight, borderColor: Colors.primary },
  filterChipText: { ...Typography.bodySmall, color: Colors.textSecondary, fontWeight: '500' },
  filterChipTextActive: { color: Colors.primaryDark },
  resultsRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.sm,
  },
  resultsText: { ...Typography.bodySmall, color: Colors.textSecondary },
  resultsCount: { fontWeight: '700', color: Colors.textPrimary },
  sortLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  listContent: { paddingHorizontal: Spacing.xl, paddingTop: Spacing.sm, paddingBottom: Spacing.xl },
  emptyState: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: {
    width: 88, height: 88, borderRadius: 44,
    backgroundColor: Colors.borderLight, alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  emptyTitle: { ...Typography.h4, color: Colors.textPrimary, marginBottom: 6 },
  emptySubtitle: { ...Typography.body, color: Colors.textSecondary, marginBottom: 20 },
  clearBtn: {
    paddingHorizontal: 24, paddingVertical: 10,
    borderRadius: BorderRadius.circle, borderWidth: 1.5, borderColor: Colors.primary,
  },
  clearBtnText: { ...Typography.label, color: Colors.primary },
});
