import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTabScrollPadding } from '../../utils/layout';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PatientStackParamList, Appointment } from '../../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { useAppointmentStore } from '../../store/appointmentStore';
import { AppointmentCard } from '../../components/appointment/AppointmentCard';
import { AppointmentCardSkeleton } from '../../components/common/SkeletonLoader';
import { EmptyState } from '../../components/common/EmptyState';

type Nav = NativeStackNavigationProp<PatientStackParamList>;
const tabs = ['Upcoming', 'Past', 'Cancelled'];

export const AppointmentsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const tabScrollPad = useTabScrollPadding();
  const navigation = useNavigation<Nav>();
  const { appointments, cancelAppointment } = useAppointmentStore();
  const [activeTab, setActiveTab] = useState(0);

  const filtered = appointments.filter((a) => {
    if (activeTab === 0) return a.status === 'confirmed' || a.status === 'pending';
    if (activeTab === 1) return a.status === 'completed';
    return a.status === 'cancelled';
  });

  const handleCancel = (id: string) => {
    Alert.alert(
      'Cancel Appointment',
      'Are you sure you want to cancel this appointment?',
      [
        { text: 'Keep Appointment', style: 'cancel' },
        { text: 'Cancel Appointment', style: 'destructive', onPress: () => cancelAppointment(id) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.headerTitle}>My Appointments</Text>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(i)}
            style={[styles.tab, activeTab === i && styles.tabActive]}
          >
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
            {activeTab === i && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: tabScrollPad }]}
        renderItem={({ item }) => (
          <AppointmentCard
            appointment={item}
            onPress={() => navigation.navigate('AppointmentDetails', { appointment: item })}
            onCancel={item.status !== 'cancelled' ? () => handleCancel(item.id) : undefined}
            onReschedule={item.status === 'confirmed' ? () => navigation.navigate('BookAppointment', { doctor: item.doctor }) : undefined}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="calendar-outline"
            title={activeTab === 0 ? 'لا توجد مواعيد قادمة' : 'لا توجد مواعيد سابقة'}
            subtitle={activeTab === 0 ? 'احجز موعدك الأول مع طبيب متخصص' : 'ستظهر مواعيدك السابقة هنا'}
            actionLabel={activeTab === 0 ? 'ابحث عن طبيب' : undefined}
            onAction={activeTab === 0 ? () => navigation.navigate('DoctorsList', {}) : undefined}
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
  filterBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  tabsContainer: {
    flexDirection: 'row', backgroundColor: Colors.white,
    borderBottomWidth: 1, borderBottomColor: Colors.borderLight,
  },
  tab: {
    flex: 1, paddingVertical: 14, alignItems: 'center',
    position: 'relative',
  },
  tabActive: {},
  tabText: { ...Typography.label, color: Colors.textSecondary },
  tabTextActive: { color: Colors.primary },
  tabIndicator: {
    position: 'absolute', bottom: 0, left: '25%', right: '25%',
    height: 2.5, backgroundColor: Colors.primary, borderRadius: 2,
  },
  list: { padding: Spacing.xl },
  emptyState: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: Colors.borderLight,
    alignItems: 'center', justifyContent: 'center', marginBottom: Spacing.lg,
  },
  emptyTitle: { ...Typography.h4, color: Colors.textPrimary, marginBottom: 8 },
  emptySubtitle: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center', paddingHorizontal: 32, marginBottom: Spacing.lg },
  bookNowBtn: {
    paddingHorizontal: Spacing.xl, paddingVertical: 12,
    borderRadius: BorderRadius.circle, backgroundColor: Colors.primary,
  },
  bookNowText: { ...Typography.button, color: Colors.white },
});
