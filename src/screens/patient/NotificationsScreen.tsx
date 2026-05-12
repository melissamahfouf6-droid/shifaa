import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { mockNotifications } from '../../data/mockData';
import { Notification } from '../../types';
import { format, parseISO } from 'date-fns';

const typeConfig: Record<string, { icon: string; color: string; bg: string }> = {
  appointment: { icon: 'calendar', color: Colors.primary, bg: Colors.primaryLight },
  reminder: { icon: 'alarm', color: Colors.warning, bg: '#FEF3C7' },
  message: { icon: 'chatbubble', color: Colors.secondary, bg: Colors.secondaryLight },
  system: { icon: 'information-circle', color: Colors.accent, bg: Colors.accentLight },
};

export const NotificationsScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const formatTime = (d: string) => {
    try { return format(parseISO(d), 'MMM d, h:mm a'); } catch { return d; }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity style={styles.markAllBtn}>
          <Text style={styles.markAllText}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockNotifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 24 }]}
        renderItem={({ item }) => {
          const config = typeConfig[item.type];
          return (
            <TouchableOpacity
              style={[styles.notifCard, !item.isRead && styles.unreadCard]}
              activeOpacity={0.8}
            >
              {!item.isRead && <View style={styles.unreadIndicator} />}
              <View style={[styles.notifIcon, { backgroundColor: config.bg }]}>
                <Ionicons name={config.icon as any} size={22} color={config.color} />
              </View>
              <View style={styles.notifContent}>
                <Text style={[styles.notifTitle, !item.isRead && styles.unreadTitle]}>{item.title}</Text>
                <Text style={styles.notifBody} numberOfLines={2}>{item.body}</Text>
                <Text style={styles.notifTime}>{formatTime(item.createdAt)}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <Text style={styles.sectionHeader}>Recent Notifications</Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 12, paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.white, ...Shadows.small,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { ...Typography.h4, color: Colors.textPrimary, flex: 1 },
  markAllBtn: {},
  markAllText: { ...Typography.label, color: Colors.primary },
  list: { padding: Spacing.xl },
  sectionHeader: { ...Typography.label, color: Colors.textSecondary, marginBottom: Spacing.sm },
  notifCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, position: 'relative', ...Shadows.small,
  },
  unreadCard: { backgroundColor: '#F0F9FF' },
  unreadIndicator: {
    position: 'absolute', left: 0, top: '30%', bottom: '30%',
    width: 3, backgroundColor: Colors.primary, borderRadius: 2,
  },
  notifIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  notifContent: { flex: 1 },
  notifTitle: { ...Typography.label, color: Colors.textPrimary },
  unreadTitle: { fontWeight: '700' },
  notifBody: { ...Typography.body, color: Colors.textSecondary, marginTop: 3, lineHeight: 20 },
  notifTime: { ...Typography.caption, color: Colors.textMuted, marginTop: 5 },
  separator: { height: Spacing.sm },
});
