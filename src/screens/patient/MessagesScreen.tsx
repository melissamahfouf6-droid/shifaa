import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTabScrollPadding } from '../../utils/layout';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { mockDoctors } from '../../data/mockData';
import { format } from 'date-fns';
import { EmptyState } from '../../components/common/EmptyState';

const conversations = mockDoctors.slice(0, 4).map((doctor, i) => ({
  id: `c${i}`,
  doctor,
  lastMessage: i === 0 ? 'Your test results look normal. Please continue...' :
               i === 1 ? 'See you at your next appointment.' :
               i === 2 ? 'I\'ve updated your prescription.' : 'Thanks for the update.',
  timestamp: new Date(Date.now() - i * 3600000 * 4),
  unread: i < 2 ? i + 1 : 0,
}));

export const MessagesScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const tabScrollPad = useTabScrollPadding();
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="create-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: tabScrollPad }]}
        ListEmptyComponent={
          <EmptyState
            icon="chatbubbles-outline"
            title="لا توجد رسائل"
            subtitle="ستظهر محادثاتك مع الأطباء هنا"
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.convoCard} activeOpacity={0.85}>
            <View style={styles.avatarWrapper}>
              <Image source={{ uri: item.doctor.avatar }} style={styles.avatar} />
              <View style={styles.onlineDot} />
            </View>
            <View style={styles.convoInfo}>
              <View style={styles.convoTop}>
                <Text style={styles.doctorName}>
                  Dr. {item.doctor.firstName} {item.doctor.lastName}
                </Text>
                <Text style={styles.timestamp}>
                  {format(item.timestamp, 'h:mm a')}
                </Text>
              </View>
              <Text style={styles.specialization}>{item.doctor.specialization}</Text>
              <View style={styles.convoBottom}>
                <Text style={[styles.lastMessage, item.unread > 0 && styles.unreadMessage]} numberOfLines={1}>
                  {item.lastMessage}
                </Text>
                {item.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadCount}>{item.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={18} color={Colors.textMuted} />
            <Text style={styles.searchPlaceholder}>Search conversations...</Text>
          </View>
        }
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
  iconBtn: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  list: { padding: Spacing.xl },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.white, borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.base, height: 44, marginBottom: Spacing.base,
    borderWidth: 1, borderColor: Colors.border,
  },
  searchPlaceholder: { ...Typography.body, color: Colors.textMuted },
  convoCard: {
    flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
    backgroundColor: Colors.white, borderRadius: BorderRadius.md,
    padding: Spacing.base, ...Shadows.small,
  },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  onlineDot: {
    position: 'absolute', bottom: 2, right: 2,
    width: 12, height: 12, borderRadius: 6,
    backgroundColor: Colors.secondary, borderWidth: 2, borderColor: Colors.white,
  },
  convoInfo: { flex: 1 },
  convoTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  doctorName: { ...Typography.label, color: Colors.textPrimary },
  timestamp: { ...Typography.caption, color: Colors.textMuted },
  specialization: { ...Typography.bodySmall, color: Colors.primary, marginTop: 2 },
  convoBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 3 },
  lastMessage: { ...Typography.bodySmall, color: Colors.textSecondary, flex: 1 },
  unreadMessage: { color: Colors.textPrimary, fontWeight: '600' },
  unreadBadge: {
    width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center', marginLeft: 8,
  },
  unreadCount: { fontSize: 10, fontWeight: '700', color: Colors.white },
  separator: { height: Spacing.sm },
});
