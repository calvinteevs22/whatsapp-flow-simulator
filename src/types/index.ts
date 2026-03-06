import { v4 as uuidv4 } from 'uuid';

export type MessageSender = 'business' | 'user';
export type MessageType = 'text' | 'image' | 'video' | 'document' | 'interactive';
export type ButtonType = 'quick_reply' | 'cta_url' | 'cta_phone';
export type TemplateCategory = 'marketing' | 'utility' | 'authentication';
export type Industry = 'ecommerce' | 'travel' | 'finance' | 'healthcare' | 'food' | 'automotive' | 'realestate' | 'education' | 'telecom';

export interface Button {
  id: string;
  type: ButtonType;
  label: string;
  value?: string;
}

export interface ListItem {
  id: string;
  title: string;
  description?: string;
}

export interface ListSection {
  title: string;
  items: ListItem[];
}

export interface Message {
  id: string;
  sender: MessageSender;
  type: MessageType;
  content: string;
  mediaUrl?: string;
  mediaType?: string;
  header?: string;
  footer?: string;
  buttons?: Button[];
  listSections?: ListSection[];
  listButtonLabel?: string;
  timestamp?: string;
}

export interface BusinessProfile {
  name: string;
  avatarUrl?: string;
  isVerified: boolean;
}

export interface FlowTemplate {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  industry: Industry;
  messages: Message[];
  businessProfile: BusinessProfile;
}

export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface AppState {
  messages: Message[];
  businessProfile: BusinessProfile;
  selectedMessageId: string | null;
  isAIGenerating: boolean;
  aiChatMessages: AIChatMessage[];
  apiKey: string;
}

export type AppAction =
  | { type: 'SET_MESSAGES'; messages: Message[] }
  | { type: 'ADD_MESSAGE'; message: Message }
  | { type: 'UPDATE_MESSAGE'; id: string; updates: Partial<Message> }
  | { type: 'DELETE_MESSAGE'; id: string }
  | { type: 'REORDER_MESSAGES'; messages: Message[] }
  | { type: 'SET_BUSINESS_PROFILE'; profile: Partial<BusinessProfile> }
  | { type: 'SELECT_MESSAGE'; id: string | null }
  | { type: 'SET_AI_GENERATING'; isGenerating: boolean }
  | { type: 'ADD_AI_CHAT_MESSAGE'; message: AIChatMessage }
  | { type: 'CLEAR_AI_CHAT' }
  | { type: 'SET_API_KEY'; key: string };

export function createMessage(partial: Partial<Message> & { sender: MessageSender; content: string }): Message {
  return {
    id: uuidv4(),
    type: 'text',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    ...partial,
  };
}

export function createButton(partial: Partial<Button> & { label: string; type: ButtonType }): Button {
  return {
    id: uuidv4(),
    ...partial,
  };
}
