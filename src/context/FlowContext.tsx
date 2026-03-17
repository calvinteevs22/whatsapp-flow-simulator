import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { AppState, AppAction, Message } from '../types';

const STORAGE_KEY = 'wa_sim_flow_state';

const defaultPlayback = {
  isPlaying: false,
  visibleCount: 0,
  speed: 1500,
  mode: 'auto' as const,
};

const defaultState: AppState = {
  messages: [],
  businessProfile: {
    name: 'Business Name',
    isVerified: true,
  },
  selectedMessageId: null,
  savedTemplates: [],
  playback: defaultPlayback,
};

function loadState(): AppState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      localStorage.removeItem('wa_sim_api_key');
      return {
        ...defaultState,
        messages: parsed.messages || [],
        businessProfile: parsed.businessProfile || defaultState.businessProfile,
        savedTemplates: parsed.savedTemplates || [],
      };
    }
  } catch { /* ignore */ }
  return defaultState;
}

function persistState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      messages: state.messages,
      businessProfile: state.businessProfile,
      savedTemplates: state.savedTemplates,
    }));
  } catch { /* quota exceeded */ }
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_MESSAGES':
      return { ...state, messages: action.messages, playback: defaultPlayback };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.message] };
    case 'ADD_MESSAGES':
      return { ...state, messages: [...state.messages, ...action.messages] };
    case 'UPDATE_MESSAGE':
      return {
        ...state,
        messages: state.messages.map((m) =>
          m.id === action.id ? { ...m, ...action.updates } : m
        ),
      };
    case 'DELETE_MESSAGE':
      return {
        ...state,
        messages: state.messages.filter((m) => m.id !== action.id),
        selectedMessageId: state.selectedMessageId === action.id ? null : state.selectedMessageId,
      };
    case 'REORDER_MESSAGES':
      return { ...state, messages: action.messages };
    case 'SET_BUSINESS_PROFILE':
      return {
        ...state,
        businessProfile: { ...state.businessProfile, ...action.profile },
      };
    case 'SELECT_MESSAGE':
      return { ...state, selectedMessageId: action.id };
    case 'DUPLICATE_MESSAGE': {
      const idx = state.messages.findIndex((m) => m.id === action.id);
      if (idx === -1) return state;
      const original = state.messages[idx];
      const clone: Message = {
        ...JSON.parse(JSON.stringify(original)),
        id: uuidv4(),
        buttons: original.buttons?.map((b) => ({ ...b, id: uuidv4() })),
        listSections: original.listSections?.map((s) => ({
          ...s,
          items: s.items.map((item) => ({ ...item, id: uuidv4() })),
        })),
        carouselCards: original.carouselCards?.map((card) => ({
          ...JSON.parse(JSON.stringify(card)),
          id: uuidv4(),
          buttons: card.buttons.map((b) => ({ ...b, id: uuidv4() })),
        })),
      };
      const newMessages = [...state.messages];
      newMessages.splice(idx + 1, 0, clone);
      return { ...state, messages: newMessages };
    }
    case 'START_PLAYBACK':
      return { ...state, playback: { ...state.playback, isPlaying: true, visibleCount: 0 } };
    case 'STOP_PLAYBACK':
      return { ...state, playback: { ...state.playback, isPlaying: false } };
    case 'ADVANCE_PLAYBACK':
      return { ...state, playback: { ...state.playback, visibleCount: state.playback.visibleCount + 1 } };
    case 'SET_PLAYBACK_SPEED':
      return { ...state, playback: { ...state.playback, speed: action.speed } };
    case 'START_INTERACTIVE': {
      const firstUserIdx = state.messages.findIndex(m => m.sender === 'user');
      const initialVisible = firstUserIdx > 0 ? firstUserIdx : state.messages.length;
      return { ...state, playback: { ...state.playback, isPlaying: true, mode: 'interactive', visibleCount: initialVisible } };
    }
    case 'INTERACTIVE_ADVANCE': {
      const msgs = state.messages;
      let next = state.playback.visibleCount;
      // Advance past the user message and all subsequent business messages
      // until we hit the next user message
      let passedUser = false;
      for (let i = state.playback.visibleCount; i < msgs.length; i++) {
        if (msgs[i].sender === 'user') {
          if (passedUser) {
            // Stop before the second user message
            next = i;
            break;
          }
          passedUser = true;
        }
        next = i + 1;
      }
      return { ...state, playback: { ...state.playback, visibleCount: next } };
    }
    case 'SAVE_TEMPLATE': {
      const template = {
        id: uuidv4(),
        name: action.name,
        savedAt: new Date().toISOString(),
        messages: JSON.parse(JSON.stringify(state.messages)),
        businessProfile: JSON.parse(JSON.stringify(state.businessProfile)),
      };
      return { ...state, savedTemplates: [...state.savedTemplates, template] };
    }
    case 'DELETE_SAVED_TEMPLATE':
      return { ...state, savedTemplates: state.savedTemplates.filter((t) => t.id !== action.id) };
    default:
      return state;
  }
}

function persistingReducer(state: AppState, action: AppAction): AppState {
  const newState = appReducer(state, action);
  // Persist only on data-changing actions
  if (['SET_MESSAGES', 'ADD_MESSAGE', 'ADD_MESSAGES', 'UPDATE_MESSAGE', 'DELETE_MESSAGE', 'DUPLICATE_MESSAGE', 'REORDER_MESSAGES', 'SET_BUSINESS_PROFILE', 'SAVE_TEMPLATE', 'DELETE_SAVED_TEMPLATE'].includes(action.type)) {
    persistState(newState);
  }
  return newState;
}

const FlowContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function FlowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(persistingReducer, undefined, loadState);
  return (
    <FlowContext.Provider value={{ state, dispatch }}>
      {children}
    </FlowContext.Provider>
  );
}

export function useFlow() {
  const ctx = useContext(FlowContext);
  if (!ctx) throw new Error('useFlow must be used within FlowProvider');
  return ctx;
}
