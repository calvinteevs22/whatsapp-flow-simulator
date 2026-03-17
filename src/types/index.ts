import { v4 as uuidv4 } from 'uuid';

export type MessageSender = 'business' | 'user';
export type MessageType = 'text' | 'image' | 'video' | 'document' | 'interactive' | 'carousel';
export type ButtonType = 'quick_reply' | 'cta_url' | 'cta_phone';
export type TemplateCategory = 'marketing' | 'utility' | 'authentication';
export type Industry = 'ecommerce' | 'travel' | 'finance' | 'healthcare' | 'food' | 'automotive' | 'realestate' | 'education' | 'telecom' | 'insurance' | 'government' | 'lending' | 'media' | 'logistics';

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

export interface CarouselCard {
  id: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  title: string;
  body: string;
  price?: string;
  buttons: Button[];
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
  carouselCards?: CarouselCard[];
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

export interface SavedTemplate {
  id: string;
  name: string;
  savedAt: string;
  messages: Message[];
  businessProfile: BusinessProfile;
}

export type ToastVariant = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

export type PlaybackMode = 'auto' | 'interactive';

export interface AppState {
  messages: Message[];
  businessProfile: BusinessProfile;
  selectedMessageId: string | null;
  savedTemplates: SavedTemplate[];
  playback: {
    isPlaying: boolean;
    visibleCount: number;
    speed: number;
    mode: PlaybackMode;
  };
}

export type AppAction =
  | { type: 'SET_MESSAGES'; messages: Message[] }
  | { type: 'ADD_MESSAGE'; message: Message }
  | { type: 'ADD_MESSAGES'; messages: Message[] }
  | { type: 'UPDATE_MESSAGE'; id: string; updates: Partial<Message> }
  | { type: 'DELETE_MESSAGE'; id: string }
  | { type: 'REORDER_MESSAGES'; messages: Message[] }
  | { type: 'SET_BUSINESS_PROFILE'; profile: Partial<BusinessProfile> }
  | { type: 'SELECT_MESSAGE'; id: string | null }
  | { type: 'DUPLICATE_MESSAGE'; id: string }
  | { type: 'START_PLAYBACK' }
  | { type: 'STOP_PLAYBACK' }
  | { type: 'ADVANCE_PLAYBACK' }
  | { type: 'SET_PLAYBACK_SPEED'; speed: number }
  | { type: 'START_INTERACTIVE' }
  | { type: 'INTERACTIVE_ADVANCE' }
  | { type: 'SAVE_TEMPLATE'; name: string }
  | { type: 'DELETE_SAVED_TEMPLATE'; id: string };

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

export function createCarouselCard(partial?: Partial<CarouselCard>): CarouselCard {
  return {
    id: uuidv4(),
    title: '',
    body: '',
    buttons: [],
    ...partial,
  };
}
