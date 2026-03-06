import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Key, Sparkles } from 'lucide-react';
import { useFlow } from '../../context/FlowContext';
import { generateFlow } from '../../services/claude';
import { scrapeWebsite, buildPromptFromScrape } from '../../services/scraper';
import type { AIChatMessage } from '../../types';
import { v4 as uuidv4 } from 'uuid';

const SUGGESTIONS = [
  'Build a marketing flow for a shoe brand',
  'Create an order confirmation flow for an online store',
  'Design an appointment reminder for a dental clinic',
  'Build a food delivery tracking flow',
  'Create a flash sale announcement for fashion',
  'Design a flight booking confirmation flow',
];

export default function AIChat() {
  const { state, dispatch } = useFlow();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showApiKeyInput, setShowApiKeyInput] = useState(!state.apiKey);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.aiChatMessages]);

  const handleSend = async (prompt?: string) => {
    const text = prompt || input.trim();
    if (!text || state.isAIGenerating) return;
    if (!state.apiKey) {
      setShowApiKeyInput(true);
      return;
    }

    setInput('');
    const userMsg: AIChatMessage = { id: uuidv4(), role: 'user', content: text };
    dispatch({ type: 'ADD_AI_CHAT_MESSAGE', message: userMsg });
    dispatch({ type: 'SET_AI_GENERATING', isGenerating: true });

    try {
      // Check if prompt contains a URL
      const urlMatch = text.match(/https?:\/\/[^\s]+/);
      let finalPrompt = text;

      if (urlMatch) {
        const scraped = await scrapeWebsite(urlMatch[0]);
        finalPrompt = buildPromptFromScrape(scraped, text);
        if (scraped.title !== 'Business') {
          dispatch({ type: 'SET_BUSINESS_PROFILE', profile: { name: scraped.title } });
        }
      }

      const messages = await generateFlow({ prompt: finalPrompt, apiKey: state.apiKey });
      dispatch({ type: 'SET_MESSAGES', messages });

      const assistantMsg: AIChatMessage = {
        id: uuidv4(),
        role: 'assistant',
        content: `Done! I've generated a ${messages.length}-message flow. You can see it in the phone preview and edit it in the flow builder.`,
      };
      dispatch({ type: 'ADD_AI_CHAT_MESSAGE', message: assistantMsg });
    } catch (err) {
      const errorMsg: AIChatMessage = {
        id: uuidv4(),
        role: 'assistant',
        content: `Error: ${err instanceof Error ? err.message : 'Something went wrong'}. Please check your API key and try again.`,
      };
      dispatch({ type: 'ADD_AI_CHAT_MESSAGE', message: errorMsg });
    } finally {
      dispatch({ type: 'SET_AI_GENERATING', isGenerating: false });
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* API Key Banner */}
      {showApiKeyInput && (
        <div className="p-3 bg-amber-50 border-b border-amber-200 shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-amber-800 font-medium mb-2">
            <Key size={12} /> Enter your Anthropic API key
          </div>
          <div className="flex gap-1.5">
            <input
              type="password"
              value={state.apiKey}
              onChange={(e) => dispatch({ type: 'SET_API_KEY', key: e.target.value })}
              placeholder="sk-ant-..."
              className="flex-1 text-xs border border-amber-300 rounded px-2 py-1.5 bg-white"
            />
            <button
              onClick={() => state.apiKey && setShowApiKeyInput(false)}
              className="text-xs bg-amber-600 text-white px-3 py-1.5 rounded font-medium hover:bg-amber-700"
            >
              Save
            </button>
          </div>
          <p className="text-[10px] text-amber-600 mt-1.5">Stored locally in your browser. Never sent to any server except Anthropic.</p>
        </div>
      )}

      {/* Chat Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {state.aiChatMessages.length === 0 && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <div className="w-12 h-12 rounded-full bg-wa-green/10 flex items-center justify-center mx-auto mb-3">
                <Sparkles size={24} className="text-wa-header" />
              </div>
              <h3 className="font-semibold text-gray-800 text-sm">AI Flow Generator</h3>
              <p className="text-xs text-gray-500 mt-1">Describe the WhatsApp flow you want to build</p>
            </div>

            <div className="space-y-1.5">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">Try these</p>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="w-full text-left text-xs text-gray-600 hover:text-wa-header hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors border border-gray-100"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {state.aiChatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                msg.role === 'user'
                  ? 'bg-wa-header text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {state.isAIGenerating && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg px-3 py-2 flex items-center gap-2 text-sm text-gray-500">
              <Loader2 size={14} className="animate-spin" /> Generating flow...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t border-gray-200 shrink-0">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Describe the flow you want..."
            className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-wa-teal"
            disabled={state.isAIGenerating}
          />
          <button
            onClick={() => handleSend()}
            disabled={state.isAIGenerating || !input.trim()}
            className="bg-wa-header text-white px-3 py-2 rounded-lg hover:bg-wa-teal disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
