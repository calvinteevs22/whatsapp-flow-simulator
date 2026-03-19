import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Phone, MoreVertical, CheckCircle2, Check } from 'lucide-react';

const PHONE_W = 320;
const PHONE_H = 620;

interface SampleMessage {
  sender: 'business' | 'user';
  content: string;
  time: string;
  buttons?: string[];
}

const sampleMessages: SampleMessage[] = [
  {
    sender: 'business',
    content: '*Welcome to StyleHub!* \n\nThanks for reaching out. We\'re here to help you find the perfect look.',
    time: '10:30',
    buttons: ['Browse Collection', 'Track Order'],
  },
  {
    sender: 'user',
    content: 'Browse Collection',
    time: '10:31',
  },
  {
    sender: 'business',
    content: 'Here are our top picks this season. Tap below to explore!',
    time: '10:31',
    buttons: ['Shop Now'],
  },
];

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="bg-white rounded-lg px-3 py-2 shadow-sm flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-gray-400"
            style={{
              animation: 'typing-bounce 1.2s ease-in-out infinite',
              animationDelay: `${i * 0.15}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function HeroPhonePreview() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showTyping, setShowTyping] = useState(false);

  useEffect(() => {
    if (visibleCount >= sampleMessages.length) return;

    // Show typing indicator first
    const typingTimer = setTimeout(() => {
      setShowTyping(true);
    }, visibleCount === 0 ? 600 : 800);

    // Then reveal the message
    const messageTimer = setTimeout(() => {
      setShowTyping(false);
      setVisibleCount((c) => c + 1);
    }, visibleCount === 0 ? 1800 : 2000);

    return () => {
      clearTimeout(typingTimer);
      clearTimeout(messageTimer);
    };
  }, [visibleCount]);

  return (
    <div
      className="relative bg-black rounded-[2.5rem] p-2.5 shadow-2xl glass-reflection"
      style={{ width: PHONE_W, height: PHONE_H }}
    >
      {/* Status bar */}
      <div className="absolute top-2.5 left-5 right-5 flex items-center justify-between z-30 px-2 py-1">
        <span className="text-white text-[11px] font-semibold">9:41</span>
        <div className="flex items-center gap-1">
          <svg width="14" height="10" viewBox="0 0 16 12" fill="white">
            <rect x="0" y="8" width="3" height="4" rx="0.5" />
            <rect x="4" y="5" width="3" height="7" rx="0.5" />
            <rect x="8" y="2" width="3" height="10" rx="0.5" />
            <rect x="12" y="0" width="3" height="12" rx="0.5" opacity="0.4" />
          </svg>
          <svg width="20" height="10" viewBox="0 0 22 12" fill="white">
            <rect x="0" y="1" width="18" height="10" rx="2" stroke="white" strokeWidth="1" fill="none" />
            <rect x="2" y="3" width="12" height="6" rx="1" fill="white" />
            <rect x="19" y="4" width="2" height="4" rx="0.5" fill="white" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[24px] bg-black rounded-b-2xl z-20" />

      {/* Screen */}
      <div className="relative w-full h-full rounded-[2rem] overflow-hidden flex flex-col">
        {/* WhatsApp header */}
        <div className="bg-wa-header text-white px-3 pt-8 pb-2 flex items-center gap-2.5 shrink-0">
          <ArrowLeft size={18} className="opacity-80" />
          <div className="w-8 h-8 rounded-full bg-wa-teal flex items-center justify-center text-xs font-semibold">
            S
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-xs">StyleHub</span>
              <CheckCircle2 size={12} className="text-wa-verified fill-wa-verified stroke-white" />
            </div>
            <div className="text-[10px] opacity-70">online</div>
          </div>
          <Phone size={16} className="opacity-80" />
          <MoreVertical size={16} className="opacity-80" />
        </div>

        {/* Chat body */}
        <div className="flex-1 wa-doodle-bg px-3 py-3 overflow-hidden space-y-2">
          {/* Date pill */}
          <div className="flex justify-center mb-1">
            <span className="bg-white/90 text-[10px] text-wa-text-secondary px-3 py-0.5 rounded-full shadow-sm">
              TODAY
            </span>
          </div>

          <AnimatePresence mode="popLayout">
            {sampleMessages.slice(0, visibleCount).map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[11px] leading-[16px] shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-wa-light-green text-wa-text'
                      : 'bg-white text-wa-text'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content.replace(/\*(.*?)\*/g, '$1')}</p>
                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    <span className="text-[9px] text-wa-text-secondary">{msg.time}</span>
                    {msg.sender === 'user' && (
                      <Check size={12} className="text-wa-blue-tick" />
                    )}
                  </div>
                  {msg.buttons && (
                    <div className="mt-1.5 space-y-1 border-t border-gray-100 pt-1.5">
                      {msg.buttons.map((label) => (
                        <div key={label} className="text-center text-wa-link text-[11px] font-medium py-0.5">
                          {label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {showTyping && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <TypingIndicator />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Chat input */}
        <div className="bg-wa-chat-bg px-2 py-1.5 flex items-center gap-1.5">
          <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-[11px] text-gray-400">
            Type a message
          </div>
          <div className="w-7 h-7 rounded-full bg-wa-teal flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <path d="M12 14.5a2.5 2.5 0 0 0 2.5-2.5V6a2.5 2.5 0 0 0-5 0v6a2.5 2.5 0 0 0 2.5 2.5Z" />
              <path d="M19 11a7 7 0 0 1-14 0" fill="none" stroke="white" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
