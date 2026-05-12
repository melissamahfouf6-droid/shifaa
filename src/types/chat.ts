import { Patient } from './index';

export type MessageRole = 'user' | 'assistant' | 'system';
export type MessageStatus = 'sending' | 'sent' | 'error';
export type TriageLevel = 'emergency' | 'urgent' | 'routine' | 'self_care';

export interface QuickReply {
  id: string;
  label: string;
  value: string;
  icon?: string;
}

export interface ActionButton {
  id: string;
  label: string;
  action: 'book_appointment' | 'call_emergency' | 'open_medication' | 'save_record' | 'share_doctor' | 'navigate';
  icon: string;
  color?: string;
  data?: Record<string, string>;
}

export interface TriageResult {
  level: TriageLevel;
  labelAr: string;
  icon: string;
  color: string;
  specialist?: string;
  timeframe?: string;
}

export interface SymptomAnalysis {
  symptoms: string[];
  possibleConditions: Array<{
    name: string;
    probability: string;
  }>;
  severity: string;
  triage: TriageResult;
  recommendations: string[];
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  status: MessageStatus;
  quickReplies?: QuickReply[];
  actions?: ActionButton[];
  triage?: TriageResult;
  isEmergency?: boolean;
}

export interface ConversationSession {
  id: string;
  startedAt: number;
  lastMessageAt: number;
  messageCount: number;
  identifiedSymptoms: string[];
  mentionedMedications: string[];
  mentionedAllergies: string[];
  triageLevel?: TriageLevel;
  summary?: string;
}

export interface UserHealthContext {
  patient: Patient | null;
  chronicConditions: string[];
  currentMedications: string[];
  allergies: string[];
  recentSymptoms: string[];
  age?: number;
  gender?: string;
}

export interface AIRequestPayload {
  messages: Array<{ role: string; content: string }>;
  temperature: number;
  max_tokens: number;
  model: string;
}
