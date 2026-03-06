import { useState } from 'react';
import type { Message, MessageSender, MessageType } from '../../types';
import { useFlow } from '../../context/FlowContext';
import ButtonEditor from './ButtonEditor';

interface MessageEditorProps {
  message: Message;
}

export default function MessageEditor({ message }: MessageEditorProps) {
  const { dispatch } = useFlow();
  const [localContent, setLocalContent] = useState(message.content);

  const update = (updates: Partial<Message>) => {
    dispatch({ type: 'UPDATE_MESSAGE', id: message.id, updates });
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-800">Edit Message</h3>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Sender</label>
          <select
            value={message.sender}
            onChange={(e) => update({ sender: e.target.value as MessageSender })}
            className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 bg-white"
          >
            <option value="business">Business</option>
            <option value="user">User</option>
          </select>
        </div>
        <div>
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Type</label>
          <select
            value={message.type}
            onChange={(e) => update({ type: e.target.value as MessageType })}
            className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 bg-white"
          >
            <option value="text">Text</option>
            <option value="image">Image</option>
            <option value="video">Video</option>
            <option value="document">Document</option>
            <option value="interactive">Interactive</option>
          </select>
        </div>
      </div>

      {message.sender === 'business' && (
        <div>
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Header (optional)</label>
          <input
            type="text"
            value={message.header || ''}
            onChange={(e) => update({ header: e.target.value || undefined })}
            placeholder="Header text..."
            className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5"
          />
        </div>
      )}

      <div>
        <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Content</label>
        <textarea
          value={localContent}
          onChange={(e) => setLocalContent(e.target.value)}
          onBlur={() => update({ content: localContent })}
          rows={3}
          placeholder="Message text... (use *bold*, _italic_, ~strikethrough~)"
          className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 resize-none"
        />
      </div>

      {(message.type === 'image' || message.type === 'video') && (
        <div>
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Media URL</label>
          <input
            type="text"
            value={message.mediaUrl || ''}
            onChange={(e) => update({ mediaUrl: e.target.value || undefined })}
            placeholder="https://example.com/image.jpg"
            className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5"
          />
        </div>
      )}

      {message.sender === 'business' && (
        <div>
          <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Footer (optional)</label>
          <input
            type="text"
            value={message.footer || ''}
            onChange={(e) => update({ footer: e.target.value || undefined })}
            placeholder="Footer text..."
            className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5"
          />
        </div>
      )}

      {message.sender === 'business' && (
        <ButtonEditor message={message} />
      )}
    </div>
  );
}
