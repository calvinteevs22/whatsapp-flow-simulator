import { useRef, useEffect } from 'react';
import { useFlow } from '../../context/FlowContext';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

export default function ChatBody() {
  const { state } = useFlow();
  const scrollRef = useRef<HTMLDivElement>(null);
  const visibleMessages = state.playback.isPlaying
    ? state.messages.slice(0, state.playback.visibleCount)
    : state.messages;
  const showTyping = state.playback.isPlaying && state.playback.visibleCount < state.messages.length;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleMessages.length, showTyping]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto wa-doodle-bg px-3 py-2 space-y-1">
      {/* Encryption notice */}
      <div className="text-center my-3">
        <div className="inline-block bg-[#FCF4CB] rounded-lg px-3 py-1.5 text-[11px] text-wa-text-secondary max-w-[280px]">
          🔒 Messages and calls are end-to-end encrypted. No one outside of this chat, not even WhatsApp, can read or listen to them.
        </div>
      </div>

      {/* TODAY date pill */}
      <div className="text-center my-2">
        <span className="inline-block bg-white/80 rounded-lg px-3 py-1 text-[11px] text-wa-text-secondary font-medium shadow-sm">
          TODAY
        </span>
      </div>

      {visibleMessages.map((msg, idx) => {
        const prevMsg = idx > 0 ? visibleMessages[idx - 1] : null;
        const senderChanged = prevMsg && prevMsg.sender !== msg.sender;
        return (
          <div key={msg.id} className={senderChanged ? 'mt-3' : ''}>
            <MessageBubble message={msg} index={idx} />
          </div>
        );
      })}

      {showTyping && <TypingIndicator />}
    </div>
  );
}
