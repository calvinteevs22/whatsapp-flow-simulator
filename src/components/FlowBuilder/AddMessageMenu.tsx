import { useState, useRef, useEffect } from 'react';
import { Plus, Type, Image, Video, FileText, MessageSquare, User, Layers } from 'lucide-react';
import { createMessage, createCarouselCard } from '../../types';
import { useFlow } from '../../context/FlowContext';
import type { MessageType } from '../../types';

export default function AddMessageMenu() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const { dispatch } = useFlow();
  const menuRef = useRef<HTMLDivElement>(null);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 200);
  };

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
    setClosing(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => {
          if (open) {
            handleClose();
          } else {
            setOpen(true);
          }
        }}
        className="flex items-center gap-1 text-builder-sm text-primary-500 hover:text-primary-700 font-medium"
      >
        <Plus size={14} /> Add
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={handleClose} />
          <div className={`absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1 w-48 ${closing ? 'animate-fade-out' : 'animate-fade-in'}`}>
            <button
              onClick={() => addMsg('business', 'text')}
              className="w-full px-3 py-2 text-left text-builder-base hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150"
            >
              <Type size={14} className="text-primary-600" /> Business Text
            </button>
            <button
              onClick={() => addMsg('business', 'image')}
              className="w-full px-3 py-2 text-left text-builder-base hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150"
            >
              <Image size={14} className="text-primary-600" /> Business Image
            </button>
            <button
              onClick={() => addMsg('business', 'video')}
              className="w-full px-3 py-2 text-left text-builder-base hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150"
            >
              <Video size={14} className="text-primary-600" /> Business Video
            </button>
            <button
              onClick={() => addMsg('business', 'document')}
              className="w-full px-3 py-2 text-left text-builder-base hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150"
            >
              <FileText size={14} className="text-primary-600" /> Business Document
            </button>
            <button
              onClick={() => addMsg('business', 'interactive')}
              className="w-full px-3 py-2 text-left text-builder-base hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150"
            >
              <MessageSquare size={14} className="text-primary-600" /> Business Interactive
            </button>
            <button
              onClick={() => addMsg('business', 'carousel')}
              className="w-full px-3 py-2 text-left text-builder-base hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150"
            >
              <Layers size={14} className="text-primary-600" /> Business Carousel
            </button>
            <div className="border-t border-gray-100 my-1" />
            <button
              onClick={() => addMsg('user', 'text')}
              className="w-full px-3 py-2 text-left text-builder-base hover:bg-gray-50 flex items-center gap-2 transition-colors duration-150"
            >
              <User size={14} className="text-gray-500" /> User Reply
            </button>
          </div>
        </>
      )}
    </div>
  );
}
