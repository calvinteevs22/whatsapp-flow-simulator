import { useState } from 'react';
import { Plus, Type, Image, MessageSquare, User } from 'lucide-react';
import { createMessage } from '../../types';
import { useFlow } from '../../context/FlowContext';

export default function AddMessageMenu() {
  const [open, setOpen] = useState(false);
  const { dispatch } = useFlow();

  const addMsg = (sender: 'business' | 'user', type: 'text' | 'image' | 'interactive') => {
    const msg = createMessage({
      sender,
      type,
      content: sender === 'user' ? 'User reply' : type === 'image' ? '' : 'New message',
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
          <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1 w-44 animate-fade-in">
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
              onClick={() => addMsg('business', 'interactive')}
              className="w-full px-3 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
            >
              <MessageSquare size={14} className="text-wa-header" /> Business Interactive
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
