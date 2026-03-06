import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { AppState, AppAction } from '../types';

const defaultState: AppState = {
  messages: [],
  businessProfile: {
    name: 'Business Name',
    isVerified: true,
  },
  selectedMessageId: null,
  isAIGenerating: false,
  aiChatMessages: [],
  apiKey: localStorage.getItem('wa_sim_api_key') || '',
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_MESSAGES':
      return { ...state, messages: action.messages };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.message] };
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
    case 'SET_AI_GENERATING':
      return { ...state, isAIGenerating: action.isGenerating };
    case 'ADD_AI_CHAT_MESSAGE':
      return { ...state, aiChatMessages: [...state.aiChatMessages, action.message] };
    case 'CLEAR_AI_CHAT':
      return { ...state, aiChatMessages: [] };
    case 'SET_API_KEY':
      localStorage.setItem('wa_sim_api_key', action.key);
      return { ...state, apiKey: action.key };
    default:
      return state;
  }
}

const FlowContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function FlowProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, defaultState);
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
