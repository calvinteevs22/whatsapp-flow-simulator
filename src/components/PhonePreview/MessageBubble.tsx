import { useState } from 'react';
import type { Message } from '../../types';
import { useFlow } from '../../context/FlowContext';
import { parseWhatsAppFormatting } from '../../utils/messageHelpers';
import ButtonGroup from './ButtonGroup';
import ListPicker from './ListPicker';
import MediaMessage from './MediaMessage';
import CarouselPreview from './CarouselPreview';
import { CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  index: number;
}

export default function MessageBubble({ message, index }: MessageBubbleProps) {
  const { state, dispatch } = useFlow();
  const [showListPicker, setShowListPicker] = useState(false);
  const isBusiness = message.sender === 'business';
  const isSelected = state.selectedMessageId === message.id;

  const handleBubbleClick = () => {
    dispatch({ type: 'SELECT_MESSAGE', id: message.id });
  };

  const handleQuickReply = (label: string) => {
    if (state.playback.mode === 'interactive' && state.playback.isPlaying) {
      dispatch({ type: 'INTERACTIVE_ADVANCE' });
    } else {
      dispatch({
        type: 'ADD_MESSAGE',
        message: {
          id: crypto.randomUUID(),
          sender: 'user',
          type: 'text',
          content: label,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      });
    }
  };

  if (message.type === 'carousel' && message.carouselCards && message.carouselCards.length > 0) {
    return (
      <div
        className="flex flex-col items-start animate-slide-up"
        style={{ animationDelay: `${index * 0.05}s` }}
        onClick={handleBubbleClick}
      >
        <CarouselPreview cards={message.carouselCards} />
        {/* Timestamp */}
        <div className="flex items-center gap-0.5 mt-0.5 ml-1">
          <span className="text-[10.5px] text-wa-text-secondary">
            {message.timestamp || '10:30'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col animate-slide-up ${isBusiness ? 'items-start' : 'items-end'}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div
        onClick={handleBubbleClick}
        className={`relative max-w-[78%] rounded-lg px-2.5 py-1.5 cursor-pointer transition-all
          ${isBusiness
            ? 'bg-white bubble-tail-left rounded-tl-none'
            : 'bg-wa-light-green bubble-tail-right rounded-tr-none'}
          ${isSelected ? 'ring-2 ring-primary-400 ring-offset-1' : ''}
          shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]`}
      >
        {/* Header */}
        {message.header && (
          <div className="font-semibold text-[13px] text-wa-text mb-0.5">{message.header}</div>
        )}

        {/* Media */}
        {(message.type === 'image' || message.type === 'video' || message.type === 'document') && (
          <MediaMessage message={message} />
        )}

        {/* Body text */}
        {message.content && (
          <div className="text-[14.2px] leading-[19px] text-wa-text">
            <span
              dangerouslySetInnerHTML={{ __html: parseWhatsAppFormatting(message.content) }}
            />
            {/* Timestamp + ticks inline spacer */}
            <span className="inline-block w-[60px]" />
          </div>
        )}

        {/* Footer */}
        {message.footer && (
          <div className="text-[11px] text-wa-text-secondary mt-0.5">{message.footer}</div>
        )}

        {/* Timestamp + read receipts */}
        <div className="absolute bottom-1 right-2 flex items-center gap-0.5">
          <span className="text-[10.5px] text-wa-text-secondary">
            {message.timestamp || '10:30'}
          </span>
          {!isBusiness && (
            <CheckCheck size={14} className="text-wa-blue-tick" />
          )}
        </div>
      </div>

      {/* Interactive buttons */}
      {isBusiness && message.buttons && message.buttons.length > 0 && (
        <ButtonGroup buttons={message.buttons} onQuickReply={handleQuickReply} />
      )}

      {/* List picker trigger */}
      {isBusiness && message.listSections && message.listSections.length > 0 && (
        <>
          <button
            onClick={() => setShowListPicker(true)}
            className="mt-1 bg-white rounded-lg px-4 py-2 text-wa-link text-sm font-medium shadow-sm max-w-[78%] w-full flex items-center justify-center gap-1"
          >
            ☰ {message.listButtonLabel || 'Select an option'}
          </button>
          {showListPicker && (
            <ListPicker
              sections={message.listSections}
              onSelect={(title) => {
                handleQuickReply(title);
                setShowListPicker(false);
              }}
              onClose={() => setShowListPicker(false)}
            />
          )}
        </>
      )}
    </div>
  );
}
