import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChatMessage, ConversationSession, UserHealthContext, QuickReply, ActionButton } from '../types/chat';
import { sendMessage as aiSendMessage, setApiKey, getApiKey } from '../services/aiService';
import { calculateAge } from '../utils/arabicNLP';
import { logError } from '../utils/errorHandler';

const STORAGE_KEYS = {
  MESSAGES: 'shifaa_chat_messages',
  SESSION: 'shifaa_chat_session',
  API_KEY: 'shifaa_ai_key',
};

const MAX_STORED_MESSAGES = 100;

interface ChatState {
  messages: ChatMessage[];
  session: ConversationSession | null;
  isTyping: boolean;
  isInitialized: boolean;
  healthContext: UserHealthContext;
  hasApiKey: boolean;

  initChat: () => Promise<void>;
  sendMessage: (text: string) => Promise<void>;
  sendQuickReply: (reply: QuickReply) => Promise<void>;
  clearChat: () => Promise<void>;
  setHealthContext: (context: Partial<UserHealthContext>) => void;
  configureApiKey: (key: string) => Promise<void>;
}

function createSession(): ConversationSession {
  return {
    id: Date.now().toString(),
    startedAt: Date.now(),
    lastMessageAt: Date.now(),
    messageCount: 0,
    identifiedSymptoms: [],
    mentionedMedications: [],
    mentionedAllergies: [],
  };
}

function makeMessage(role: 'user' | 'assistant', content: string, extras?: Partial<ChatMessage>): ChatMessage {
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
    role,
    content,
    timestamp: Date.now(),
    status: 'sent',
    ...extras,
  };
}

const GREETING = `وعليكم السلام! 👋

أنا دكتور شفاء، مساعدك الصحي الذكي في تطبيق شفاء.

أقدر أساعدك في:
• تحليل أعراضك وتوجيهك للتخصص المناسب
• معلومات عن الأدوية والأمراض الشائعة
• نصائح صحية مخصصة لبيئة الكويت
• حالات الطوارئ والتوجيه السريع

صف لي أعراضك أو اسألني عن أي موضوع صحي 🩺

⚠️ تنويه: أنا مساعد ذكاء اصطناعي، ولست طبيباً حقيقياً. في حالات الطوارئ اتصل بـ ١١٢.`;

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  session: null,
  isTyping: false,
  isInitialized: false,
  hasApiKey: false,
  healthContext: {
    patient: null,
    chronicConditions: [],
    currentMedications: [],
    allergies: [],
    recentSymptoms: [],
  },

  initChat: async () => {
    try {
      const [savedMessages, savedKey] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.MESSAGES),
        AsyncStorage.getItem(STORAGE_KEYS.API_KEY),
      ]);

      if (savedKey) {
        setApiKey(savedKey);
      }

      const messages: ChatMessage[] = savedMessages ? JSON.parse(savedMessages) : [];

      if (messages.length === 0) {
        const greeting = makeMessage('assistant', GREETING);
        messages.push(greeting);
      }

      set({
        messages,
        session: createSession(),
        isInitialized: true,
        hasApiKey: !!savedKey,
      });
    } catch (err) {
      logError(err, 'chatStore.initChat');
      const greeting = makeMessage('assistant', GREETING);
      set({
        messages: [greeting],
        session: createSession(),
        isInitialized: true,
      });
    }
  },

  sendMessage: async (text: string) => {
    const { messages, healthContext, session } = get();
    if (!text.trim()) return;

    const userMsg = makeMessage('user', text.trim(), { status: 'sending' });
    const updatedMessages = [...messages, { ...userMsg, status: 'sent' as const }];

    set({ messages: updatedMessages, isTyping: true });

    try {
      const response = await aiSendMessage(text.trim(), updatedMessages, healthContext);

      const assistantMsg = makeMessage('assistant', response.content, {
        quickReplies: response.quickReplies,
        actions: response.actions,
        isEmergency: response.isEmergency,
        triage: response.emergency.triage ?? undefined,
      });

      const newMessages = [...updatedMessages, assistantMsg];
      set({
        messages: newMessages,
        isTyping: false,
        session: session ? {
          ...session,
          lastMessageAt: Date.now(),
          messageCount: session.messageCount + 2,
        } : null,
      });

      const toStore = newMessages.slice(-MAX_STORED_MESSAGES);
      AsyncStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(toStore)).catch(e =>
        logError(e, 'chatStore.persistMessages')
      );
    } catch (err) {
      logError(err, 'chatStore.sendMessage');
      const errorMsg = makeMessage('assistant', 'عذراً، حدث خطأ. حاول مرة أخرى أو اتصل بالطوارئ ١١٢ إذا كانت حالة طارئة.', {
        status: 'error',
      });
      set({
        messages: [...updatedMessages, errorMsg],
        isTyping: false,
      });
    }
  },

  sendQuickReply: async (reply: QuickReply) => {
    await get().sendMessage(reply.value);
  },

  clearChat: async () => {
    const greeting = makeMessage('assistant', GREETING);
    set({
      messages: [greeting],
      session: createSession(),
    });
    await AsyncStorage.removeItem(STORAGE_KEYS.MESSAGES).catch(e =>
      logError(e, 'chatStore.clearChat')
    );
  },

  setHealthContext: (context: Partial<UserHealthContext>) => {
    set(state => ({
      healthContext: { ...state.healthContext, ...context },
    }));
  },

  configureApiKey: async (key: string) => {
    setApiKey(key);
    await AsyncStorage.setItem(STORAGE_KEYS.API_KEY, key).catch(e =>
      logError(e, 'chatStore.configureApiKey')
    );
    set({ hasApiKey: true });
  },
}));

export function buildContextFromPatient(patient: any): Partial<UserHealthContext> {
  if (!patient) return {};
  return {
    patient,
    allergies: patient.allergies || [],
    age: patient.dateOfBirth ? calculateAge(patient.dateOfBirth) : undefined,
    gender: patient.gender,
  };
}
