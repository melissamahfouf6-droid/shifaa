import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, StatusBar, KeyboardAvoidingView, Platform,
  Alert, Animated, Linking, Modal, ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../constants/theme';
import { AR } from '../../constants/arabic';
import { AI_SUGGESTIONS } from '../../data/arabicMedical';
import { useSubscriptionStore } from '../../store/subscriptionStore';
import { useAuthStore } from '../../store/authStore';
import { useChatStore, buildContextFromPatient } from '../../store/chatStore';
import { ChatMessage, QuickReply, ActionButton } from '../../types/chat';

// ─── Typing indicator with animated dots ───
const TypingIndicator: React.FC = () => {
  const dots = [useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current];

  useEffect(() => {
    const animations = dots.map((dot, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 180),
          Animated.timing(dot, { toValue: 1, duration: 350, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 350, useNativeDriver: true }),
        ]),
      ),
    );
    animations.forEach(a => a.start());
    return () => animations.forEach(a => a.stop());
  }, []);

  return (
    <View style={[styles.msgRow, styles.msgRowAI]}>
      <View style={styles.aiBubbleAvatar}>
        <Text style={styles.avatarIcon}>🩺</Text>
      </View>
      <View style={[styles.bubble, styles.bubbleAI, styles.typingBubble]}>
        <Text style={styles.typingLabel}>{AR.aiTyping}</Text>
        <View style={styles.typingDots}>
          {dots.map((dot, i) => (
            <Animated.View key={i} style={[styles.dot, { opacity: dot, transform: [{ translateY: dot.interpolate({ inputRange: [0, 1], outputRange: [0, -5] }) }] }]} />
          ))}
        </View>
      </View>
    </View>
  );
};

// ─── Emergency banner ───
const EmergencyBanner: React.FC = () => (
  <TouchableOpacity style={styles.emergencyBanner} onPress={() => Linking.openURL('tel:112')} activeOpacity={0.8}>
    <Ionicons name="warning" size={18} color="#FFF" />
    <Text style={styles.emergencyBannerText}>{AR.aiEmergencyBanner}</Text>
    <Ionicons name="call" size={18} color="#FFF" />
  </TouchableOpacity>
);

// ─── Quick reply chips ───
const QuickReplies: React.FC<{ replies: QuickReply[]; onPress: (r: QuickReply) => void }> = ({ replies, onPress }) => {
  if (replies.length === 0) return null;
  return (
    <View style={styles.quickReplies}>
      {replies.map(r => (
        <TouchableOpacity key={r.id} style={styles.quickReplyChip} onPress={() => onPress(r)} activeOpacity={0.7}>
          <Text style={styles.quickReplyText}>{r.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─── Action buttons ───
const ActionButtons: React.FC<{ actions: ActionButton[]; navigation: any }> = ({ actions, navigation }) => {
  if (actions.length === 0) return null;

  const handleAction = (action: ActionButton) => {
    switch (action.action) {
      case 'call_emergency':
        Linking.openURL('tel:112');
        break;
      case 'book_appointment':
        navigation.navigate('DoctorsList', { title: 'حجز موعد' });
        break;
      case 'open_medication':
        navigation.navigate('MedicationTracker');
        break;
      default:
        break;
    }
  };

  return (
    <View style={styles.actionsContainer}>
      {actions.map(a => (
        <TouchableOpacity
          key={a.id}
          style={[styles.actionBtn, { backgroundColor: a.color || Colors.primary }]}
          onPress={() => handleAction(a)}
          activeOpacity={0.8}
        >
          <Ionicons name={a.icon as any} size={18} color="#FFF" />
          <Text style={styles.actionBtnText}>{a.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─── Single message bubble ───
const MessageBubble: React.FC<{
  msg: ChatMessage;
  onQuickReply: (r: QuickReply) => void;
  navigation: any;
  isLast: boolean;
}> = ({ msg, onQuickReply, navigation, isLast }) => {
  const isUser = msg.role === 'user';
  const time = new Date(msg.timestamp);
  const timeStr = `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`;

  return (
    <View>
      <View style={[styles.msgRow, isUser ? styles.msgRowUser : styles.msgRowAI]}>
        {!isUser && (
          <View style={[styles.aiBubbleAvatar, msg.isEmergency && styles.avatarEmergency]}>
            <Text style={styles.avatarIcon}>{msg.isEmergency ? '🚨' : '🩺'}</Text>
          </View>
        )}
        <View style={[
          styles.bubble,
          isUser ? styles.bubbleUser : styles.bubbleAI,
          msg.isEmergency && styles.bubbleEmergency,
        ]}>
          {msg.triage && (
            <View style={[styles.triageBadge, { backgroundColor: msg.triage.color + '20' }]}>
              <Text style={styles.triageIcon}>{msg.triage.icon}</Text>
              <Text style={[styles.triageText, { color: msg.triage.color }]}>{msg.triage.labelAr}</Text>
            </View>
          )}
          <Text style={[styles.bubbleText, isUser && styles.bubbleTextUser]}>{msg.content}</Text>
          <View style={styles.bubbleFooter}>
            <Text style={[styles.bubbleTime, isUser && styles.bubbleTimeUser]}>{timeStr}</Text>
            {isUser && msg.status === 'sent' && <Ionicons name="checkmark-done" size={14} color="rgba(255,255,255,0.7)" />}
            {isUser && msg.status === 'sending' && <Ionicons name="time-outline" size={14} color="rgba(255,255,255,0.5)" />}
          </View>
        </View>
      </View>
      {isLast && !isUser && msg.actions && msg.actions.length > 0 && (
        <ActionButtons actions={msg.actions} navigation={navigation} />
      )}
      {isLast && !isUser && msg.quickReplies && msg.quickReplies.length > 0 && (
        <QuickReplies replies={msg.quickReplies} onPress={onQuickReply} />
      )}
    </View>
  );
};

// ─── Suggestion cards (shown at start) ───
const SuggestionCards: React.FC<{ onSelect: (text: string) => void }> = ({ onSelect }) => (
  <View style={styles.suggestionsWrap}>
    <Text style={styles.suggestionsTitle}>{AR.suggestedQuestions}</Text>
    <View style={styles.suggestionsGrid}>
      {AI_SUGGESTIONS.map((s, i) => (
        <TouchableOpacity key={i} onPress={() => onSelect(s.text)} style={styles.suggestionCard} activeOpacity={0.7}>
          <Text style={styles.suggestionIcon}>{s.icon}</Text>
          <Text style={styles.suggestionText}>{s.text}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

// ─── API Key modal ───
const ApiKeyModal: React.FC<{
  visible: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
}> = ({ visible, onClose, onSave }) => {
  const [key, setKey] = useState('');

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{AR.aiConfigureKey}</Text>
          <Text style={styles.modalSubtitle}>أدخل مفتاح OpenAI API لتفعيل الذكاء الاصطناعي الكامل. بدونه، ستحصل على إجابات محدودة مبنية محلياً.</Text>
          <TextInput
            style={styles.modalInput}
            value={key}
            onChangeText={setKey}
            placeholder="sk-..."
            placeholderTextColor={Colors.textMuted}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
          />
          <View style={styles.modalActions}>
            <TouchableOpacity style={styles.modalCancelBtn} onPress={onClose}>
              <Text style={styles.modalCancelText}>إلغاء</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalSaveBtn, !key.startsWith('sk-') && styles.modalSaveBtnDisabled]}
              onPress={() => { onSave(key); onClose(); }}
              disabled={!key.startsWith('sk-')}
            >
              <Text style={styles.modalSaveText}>حفظ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

// ═══════════════════════════════════════════════
// Main Screen
// ═══════════════════════════════════════════════
export const AIChatScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { isPremium } = useSubscriptionStore();
  const premium = isPremium();
  const user = useAuthStore(s => s.user);

  const {
    messages, isTyping, isInitialized, hasApiKey,
    initChat, sendMessage, sendQuickReply, clearChat,
    setHealthContext, configureApiKey,
  } = useChatStore();

  const [input, setInput] = useState('');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    initChat();
  }, []);

  useEffect(() => {
    if (user) {
      setHealthContext(buildContextFromPatient(user));
    }
  }, [user]);

  const handleSend = useCallback((text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setInput('');
    sendMessage(msg.trim());
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [input, sendMessage]);

  const handleQuickReply = useCallback((reply: QuickReply) => {
    sendQuickReply(reply);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [sendQuickReply]);

  const handleClear = () => {
    Alert.alert('مسح المحادثة', 'هل تريد مسح جميع الرسائل؟ لا يمكن التراجع.', [
      { text: 'إلغاء', style: 'cancel' },
      { text: 'مسح', style: 'destructive', onPress: clearChat },
    ]);
  };

  const showOnlySuggestions = messages.length <= 1;

  if (!isInitialized) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient colors={['#0EA5E9', '#0369A1']} style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Ionicons name="arrow-back" size={22} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <View style={styles.aiAvatar}>
            <Text style={styles.aiAvatarText}>🩺</Text>
            <View style={[styles.onlineDot, hasApiKey ? styles.onlineDotActive : styles.onlineDotInactive]} />
          </View>
          <View>
            <Text style={styles.headerTitle}>{AR.aiChatTitle}</Text>
            <Text style={styles.headerSub}>
              {isTyping ? AR.aiTyping : (hasApiKey ? AR.aiOnline : AR.aiOffline)}
            </Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => setShowKeyModal(true)} style={styles.headerBtn}>
            <Ionicons name="settings-outline" size={20} color="rgba(255,255,255,0.85)" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleClear} style={styles.headerBtn}>
            <Ionicons name="trash-outline" size={20} color="rgba(255,255,255,0.85)" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <EmergencyBanner />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={0}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
          keyboardShouldPersistTaps="handled"
        >
          {showOnlySuggestions && <SuggestionCards onSelect={handleSend} />}

          {messages.map((msg, index) => (
            <MessageBubble
              key={msg.id}
              msg={msg}
              onQuickReply={handleQuickReply}
              navigation={navigation}
              isLast={index === messages.length - 1}
            />
          ))}

          {isTyping && <TypingIndicator />}
        </ScrollView>

        {/* Input bar */}
        <View style={[styles.inputBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder={AR.typeMessage}
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={1000}
            textAlign="right"
            returnKeyType="send"
            onSubmitEditing={() => handleSend()}
          />
          <TouchableOpacity
            onPress={() => handleSend()}
            style={[styles.sendBtn, (!input.trim() || isTyping) && styles.sendBtnDisabled]}
            disabled={!input.trim() || isTyping}
            activeOpacity={0.7}
          >
            <Ionicons name="send" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.footerDisclaimer}>{AR.aiDisclaimer}</Text>
      </KeyboardAvoidingView>

      <ApiKeyModal
        visible={showKeyModal}
        onClose={() => setShowKeyModal(false)}
        onSave={(key) => {
          configureApiKey(key);
          Alert.alert('تم', AR.aiKeySaved);
        }}
      />
    </View>
  );
};

// ═══════════════════════════════════════════════
// Styles
// ═══════════════════════════════════════════════
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  loadingContainer: { alignItems: 'center', justifyContent: 'center' },

  // Header
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingBottom: 14, paddingHorizontal: Spacing.base,
  },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center',
  },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, marginHorizontal: 8 },
  headerRight: { flexDirection: 'row', gap: 6 },
  aiAvatar: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center',
  },
  aiAvatarText: { fontSize: 22 },
  onlineDot: {
    position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6,
    borderWidth: 2, borderColor: '#0369A1',
  },
  onlineDotActive: { backgroundColor: '#22C55E' },
  onlineDotInactive: { backgroundColor: '#F59E0B' },
  headerTitle: { ...Typography.h5, color: '#FFF' },
  headerSub: { ...Typography.caption, color: 'rgba(255,255,255,0.8)' },

  // Emergency banner
  emergencyBanner: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: '#DC2626', paddingVertical: 8, paddingHorizontal: Spacing.base,
  },
  emergencyBannerText: { ...Typography.labelSmall, color: '#FFF' },

  // Messages
  messagesContainer: { padding: Spacing.base, gap: Spacing.md, paddingBottom: 20 },

  // Suggestions
  suggestionsWrap: { marginBottom: Spacing.lg },
  suggestionsTitle: {
    ...Typography.bodyMedium, color: Colors.textSecondary, textAlign: 'center', marginBottom: Spacing.md,
  },
  suggestionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, justifyContent: 'center' },
  suggestionCard: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#FFF', borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md, paddingVertical: 10,
    borderWidth: 1, borderColor: Colors.borderLight,
    ...Shadows.small,
    width: '47%',
  },
  suggestionIcon: { fontSize: 18 },
  suggestionText: { ...Typography.bodySmall, color: Colors.textPrimary, fontFamily: 'Tajawal_500Medium', flex: 1, textAlign: 'right' },

  // Message rows
  msgRow: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-end', maxWidth: '88%' },
  msgRowUser: { alignSelf: 'flex-end', flexDirection: 'row-reverse' },
  msgRowAI: { alignSelf: 'flex-start' },
  aiBubbleAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: Colors.primaryLight, alignItems: 'center', justifyContent: 'center',
  },
  avatarEmergency: { backgroundColor: '#FEE2E2' },
  avatarIcon: { fontSize: 17 },

  // Bubbles
  bubble: {
    borderRadius: BorderRadius.xl, padding: Spacing.md,
    maxWidth: '85%', gap: 6,
  },
  bubbleUser: {
    backgroundColor: Colors.primary, borderBottomRightRadius: 4,
  },
  bubbleAI: {
    backgroundColor: '#FFF', borderBottomLeftRadius: 4, ...Shadows.small,
  },
  bubbleEmergency: {
    backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA',
  },
  bubbleText: { ...Typography.body, color: Colors.textPrimary, lineHeight: 24 },
  bubbleTextUser: { color: '#FFF' },
  bubbleFooter: { flexDirection: 'row', alignItems: 'center', gap: 4, justifyContent: 'flex-start' },
  bubbleTime: { ...Typography.caption, color: Colors.textMuted },
  bubbleTimeUser: { color: 'rgba(255,255,255,0.7)' },

  // Triage badge
  triageBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 10, paddingVertical: 4, borderRadius: BorderRadius.circle,
    alignSelf: 'flex-start', marginBottom: 4,
  },
  triageIcon: { fontSize: 14 },
  triageText: { ...Typography.labelSmall, fontFamily: 'Tajawal_700Bold' },

  // Typing indicator
  typingBubble: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 14 },
  typingLabel: { ...Typography.caption, color: Colors.textMuted },
  typingDots: { flexDirection: 'row', gap: 5, alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },

  // Quick replies
  quickReplies: {
    flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm,
    paddingHorizontal: 40, marginTop: 4,
  },
  quickReplyChip: {
    backgroundColor: '#FFF', borderRadius: BorderRadius.circle,
    paddingHorizontal: Spacing.md, paddingVertical: 8,
    borderWidth: 1.5, borderColor: Colors.primary,
  },
  quickReplyText: { ...Typography.bodySmall, color: Colors.primary, fontFamily: 'Tajawal_500Medium' },

  // Action buttons
  actionsContainer: {
    flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm,
    paddingHorizontal: 40, marginTop: 6,
  },
  actionBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderRadius: BorderRadius.lg, paddingHorizontal: Spacing.md, paddingVertical: 10,
    ...Shadows.small,
  },
  actionBtnText: { ...Typography.labelSmall, color: '#FFF' },

  // Input
  inputBar: {
    flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.sm,
    paddingHorizontal: Spacing.base, paddingTop: Spacing.sm,
    backgroundColor: '#FFF', borderTopWidth: 1, borderTopColor: Colors.borderLight,
  },
  input: {
    flex: 1, minHeight: 44, maxHeight: 120, borderRadius: BorderRadius.xxl,
    backgroundColor: '#F0F4F8', paddingHorizontal: Spacing.base,
    paddingTop: 12, paddingBottom: 12,
    ...Typography.body, color: Colors.textPrimary,
    borderWidth: 1, borderColor: Colors.borderLight,
  },
  sendBtn: {
    width: 46, height: 46, borderRadius: 23,
    backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center',
    ...Shadows.primary,
  },
  sendBtnDisabled: { backgroundColor: Colors.border, shadowOpacity: 0 },

  footerDisclaimer: {
    ...Typography.caption, color: Colors.textMuted,
    textAlign: 'center', paddingHorizontal: Spacing.xl, paddingBottom: 4, paddingTop: 2,
    backgroundColor: '#FFF',
  },

  // Modal
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', alignItems: 'center', padding: Spacing.xl,
  },
  modalContent: {
    backgroundColor: '#FFF', borderRadius: BorderRadius.xl, padding: Spacing.xl,
    width: '100%', maxWidth: 400,
    ...Shadows.large,
  },
  modalTitle: { ...Typography.h4, color: Colors.textPrimary, textAlign: 'center', marginBottom: Spacing.sm },
  modalSubtitle: { ...Typography.bodySmall, color: Colors.textSecondary, textAlign: 'center', marginBottom: Spacing.lg, lineHeight: 22 },
  modalInput: {
    borderWidth: 1, borderColor: Colors.border, borderRadius: BorderRadius.lg,
    padding: Spacing.md, ...Typography.body, color: Colors.textPrimary,
    backgroundColor: Colors.background, marginBottom: Spacing.lg,
    textAlign: 'left',
  },
  modalActions: { flexDirection: 'row', gap: Spacing.md },
  modalCancelBtn: {
    flex: 1, paddingVertical: 12, borderRadius: BorderRadius.lg,
    backgroundColor: Colors.background, alignItems: 'center',
  },
  modalCancelText: { ...Typography.button, color: Colors.textSecondary },
  modalSaveBtn: {
    flex: 1, paddingVertical: 12, borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primary, alignItems: 'center',
  },
  modalSaveBtnDisabled: { backgroundColor: Colors.border },
  modalSaveText: { ...Typography.button, color: '#FFF' },
});
