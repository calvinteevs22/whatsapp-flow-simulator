import { useState } from 'react';
import { Plus, Type, Image, Video, FileText, MessageSquare, User, Layers } from 'lucide-react';
import { createMessage, createCarouselCard } from '../../types';
import { useFlow } from '../../context/FlowContext';
import type { MessageType } from '../../types';

export default function AddMessageMenu() {
  const [open, setOpen] = useState(false);
  const { dispatch } = useFlow();

  const addMsg = (sender: 'business' | 'user', type: MessageType) => {
    const defaults: Record<MessageType, string> = {
      text: sender === 'user' ? 'User reply' : 'New message',
      image: '',
      video: '',
      document: 'document.pdf',
      interactive: 'New message',
      carousel: '',
    };
    const msg = createMessage({
      sender,
      type,
      content: defaults[type],
      ...(type === 'carousel' ? { carouselCards: [createCarouselCard(), createCarouselCard()] } : {}),
    });
    dispatch({ type: 'ADD_MESSAGE', message: msg });
    dispatch({ type: 'SELECT_MESSAGE', id: msg.id });
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-xs text-wa-link hover:text-wa-header font-medium"
      >
        <Plus size={14} /> Add
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1 w-48 animate-fade-in">
            <button
              onClick={() => addMsg('business', 'text')}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Type size={14} className="text-wa-header" /> Business Text
            </button>
            <button
              onClick={() => addMsg('business', 'image')}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Image size={14} className="text-wa-header" /> Business Image
            </button>
            <button
              onClick={() => addMsg('business', 'video')}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Video size={14} className="text-wa-header" /> Business Video
            </button>
            <button
              onClick={() => addMsg('business', 'document')}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <FileText size={14} className="text-wa-header" /> Business Document
            </button>
            <button
              onClick={() => addMsg('business', 'interactive')}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <MessageSquare size={14} className="text-wa-header" /> Business Interactive
            </button>
            <button
              onClick={() => addMsg('business', 'carousel')}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <Layers size={14} className="text-wa-header" /> Business Carousel
            </button>
            <div className="border-t border-gray-100 my-1" />
            <button
              onClick={() => addMsg('user', 'text')}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <User size={14} className="text-gray-500" /> User Reply
            </button>
          </div>
        </>
      )}
    </div>
  );
}
