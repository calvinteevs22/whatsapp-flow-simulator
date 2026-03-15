import { useState, useEffect, useRef, useCallback } from 'react';
import { Upload, ImageIcon, X, FileText } from 'lucide-react';
import type { Message, MessageSender, MessageType } from '../../types';
import { useFlow } from '../../context/FlowContext';
import ButtonEditor from './ButtonEditor';
import ListSectionEditor from './ListSectionEditor';
import CarouselEditor from './CarouselEditor';

interface MessageEditorProps {
  message: Message;
}

function CharCount({ current, max }: { current: number; max: number }) {
  const pct = current / max;
  const color = pct >= 1 ? 'text-red-500' : pct >= 0.9 ? 'text-amber-500' : 'text-gray-400';
  return (
    <span className={`text-[10px] ${color}`}>
      {current} / {max}
    </span>
  );
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function MessageEditor({ message }: MessageEditorProps) {
  const { dispatch } = useFlow();
  const [localContent, setLocalContent] = useState(message.content);
  const [mediaError, setMediaError] = useState('');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const update = useCallback((updates: Partial<Message>) => {
    dispatch({ type: 'UPDATE_MESSAGE', id: message.id, updates });
  }, [dispatch, message.id]);

  // Debounced live preview for content
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (localContent !== message.content) {
        update({ content: localContent });
      }
    }, 300);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [localContent, message.content, update]);

  const handleFileUpload = (file: File) => {
    setMediaError('');
    if (file.size > MAX_FILE_SIZE) {
      setMediaError('File too large. Max 5MB.');
      return;
    }
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');
    const isDocument = file.type === 'application/pdf' || file.type.startsWith('application/');
    if (!isImage && !isVideo && !isDocument) {
      setMediaError('Unsupported file type.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      update({ mediaUrl: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
    e.target.value = '';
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
            <option value="carousel">Carousel</option>
          </select>
        </div>
      </div>

      {message.type === 'carousel' ? (
        <CarouselEditor message={message} />
      ) : (
        <>
          {message.sender === 'business' && (
            <div>
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Header (optional)</label>
                <CharCount current={(message.header || '').length} max={60} />
              </div>
              <input
                type="text"
                value={message.header || ''}
                onChange={(e) => update({ header: e.target.value || undefined })}
                placeholder="Header text..."
                maxLength={60}
                className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Content</label>
              <CharCount current={localContent.length} max={1024} />
            </div>
            <textarea
              value={localContent}
              onChange={(e) => setLocalContent(e.target.value)}
              rows={3}
              placeholder="Message text... (use *bold*, _italic_, ~strikethrough~)"
              className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 resize-none"
            />
          </div>

          {(message.type === 'image' || message.type === 'video' || message.type === 'document') && (
            <div>
              <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Media</label>

              {/* Thumbnail preview */}
              {message.mediaUrl && (
                <div className="mt-1 mb-2 relative inline-block">
                  {message.type === 'image' ? (
                    <img
                      src={message.mediaUrl}
                      alt="Preview"
                      className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  ) : message.type === 'video' ? (
                    <video
                      src={message.mediaUrl}
                      className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg border border-gray-200 bg-gray-50 flex flex-col items-center justify-center">
                      <FileText size={20} className="text-wa-link" />
                      <span className="text-[8px] text-gray-500 mt-0.5 truncate max-w-[56px]">
                        {message.content || 'file'}
                      </span>
                    </div>
                  )}
                  <button
                    onClick={() => update({ mediaUrl: undefined })}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                  >
                    <X size={10} />
                  </button>
                </div>
              )}

              {/* Upload zone */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="mt-1 border-2 border-dashed border-gray-200 rounded-lg p-3 text-center cursor-pointer hover:border-wa-teal hover:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col items-center gap-1">
                  <Upload size={16} className="text-gray-400" />
                  <span className="text-xs text-gray-500">
                    Drop a file or <span className="text-wa-link">browse</span>
                  </span>
                  <span className="text-[10px] text-gray-400">PNG, JPG, GIF, MP4, PDF, DOC up to 5MB</span>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                className="hidden"
                onChange={handleFileChange}
              />

              {mediaError && (
                <p className="text-[10px] text-red-500 mt-1">{mediaError}</p>
              )}

              {/* Or use URL */}
              <div className="mt-2">
                <label className="text-[10px] text-gray-400">Or paste a URL</label>
                <input
                  type="text"
                  value={message.mediaUrl?.startsWith('data:') ? '' : (message.mediaUrl || '')}
                  onChange={(e) => update({ mediaUrl: e.target.value || undefined })}
                  placeholder="https://example.com/image.jpg"
                  className="mt-0.5 w-full text-xs border border-gray-200 rounded px-2 py-1"
                />
              </div>
            </div>
          )}

          {message.sender === 'business' && (
            <div>
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Footer (optional)</label>
                <CharCount current={(message.footer || '').length} max={60} />
              </div>
              <input
                type="text"
                value={message.footer || ''}
                onChange={(e) => update({ footer: e.target.value || undefined })}
                placeholder="Footer text..."
                maxLength={60}
                className="mt-1 w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5"
              />
            </div>
          )}

          {message.sender === 'business' && (
            <ButtonEditor message={message} />
          )}

          {message.sender === 'business' && (
            <ListSectionEditor message={message} />
          )}
        </>
      )}
    </div>
  );
}
