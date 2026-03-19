import { useState, useEffect, useRef, useCallback } from 'react';
import { Upload, ImageIcon, X, FileText, ChevronDown, ChevronRight } from 'lucide-react';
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
    <span className={`text-builder-xs ${color}`}>
      {current} / {max}
    </span>
  );
}

function CollapsibleSection({
  title,
  badge,
  defaultOpen = false,
  children,
}: {
  title: string;
  badge?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-1.5 px-3 py-2 bg-builder-section-bg hover:bg-gray-200 transition-colors text-left"
      >
        {open ? (
          <ChevronDown size={14} className="text-gray-400 shrink-0" />
        ) : (
          <ChevronRight size={14} className="text-gray-400 shrink-0" />
        )}
        <span className="text-builder-sm font-semibold text-gray-600 uppercase tracking-wider flex-1">{title}</span>
        {badge && (
          <span className="text-builder-xs bg-gray-300/50 text-gray-500 px-1.5 py-0.5 rounded font-medium">
            {badge}
          </span>
        )}
      </button>
      {open && <div className="p-3">{children}</div>}
    </div>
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
    <div className="space-y-2">
      <h3 className="text-builder-base font-semibold text-gray-800">Edit Message</h3>

      {/* Sender / Type — always open */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">Sender</label>
          <select
            value={message.sender}
            onChange={(e) => update({ sender: e.target.value as MessageSender })}
            className="mt-1 w-full text-builder-base border border-builder-input-border rounded-lg px-2 py-1.5 bg-white"
          >
            <option value="business">Business</option>
            <option value="user">User</option>
          </select>
        </div>
        <div>
          <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">Type</label>
          <select
            value={message.type}
            onChange={(e) => update({ type: e.target.value as MessageType })}
            className="mt-1 w-full text-builder-base border border-builder-input-border rounded-lg px-2 py-1.5 bg-white"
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
        <div className="space-y-2">
          {message.sender === 'business' && (
            <CollapsibleSection title="Header" defaultOpen={!!message.header}>
              <div className="flex items-center justify-between mb-1">
                <label className="text-builder-xs text-builder-label">Optional header text</label>
                <CharCount current={(message.header || '').length} max={60} />
              </div>
              <input
                type="text"
                value={message.header || ''}
                onChange={(e) => update({ header: e.target.value || undefined })}
                placeholder="Header text..."
                maxLength={60}
                className="w-full text-builder-base border border-builder-input-border rounded-lg px-2 py-1.5"
              />
            </CollapsibleSection>
          )}

          <CollapsibleSection title="Content" defaultOpen>
            <div className="flex items-center justify-between mb-1">
              <label className="text-builder-xs text-builder-label">Message text</label>
              <CharCount current={localContent.length} max={1024} />
            </div>
            <textarea
              value={localContent}
              onChange={(e) => setLocalContent(e.target.value)}
              rows={3}
              placeholder="Message text... (use *bold*, _italic_, ~strikethrough~)"
              className="w-full text-builder-base border border-builder-input-border rounded-lg px-2 py-1.5 resize-none"
            />
          </CollapsibleSection>

          {(message.type === 'image' || message.type === 'video' || message.type === 'document') && (
            <CollapsibleSection title="Media" defaultOpen={!!message.mediaUrl}>
              {/* Thumbnail preview */}
              {message.mediaUrl && (
                <div className="mb-2 relative inline-block">
                  {message.type === 'image' ? (
                    <img
                      src={message.mediaUrl}
                      alt="Preview"
                      className="w-16 h-16 object-cover rounded-lg border border-builder-border"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  ) : message.type === 'video' ? (
                    <video
                      src={message.mediaUrl}
                      className="w-16 h-16 object-cover rounded-lg border border-builder-border"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-lg border border-builder-border bg-gray-50 flex flex-col items-center justify-center">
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
                className="border-2 border-dashed border-builder-border rounded-lg p-3 text-center cursor-pointer hover:border-primary-400 hover:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col items-center gap-1">
                  <Upload size={16} className="text-gray-400" />
                  <span className="text-builder-sm text-gray-500">
                    Drop a file or <span className="text-primary-500">browse</span>
                  </span>
                  <span className="text-builder-xs text-gray-400">PNG, JPG, GIF, MP4, PDF, DOC up to 5MB</span>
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
                <p className="text-builder-xs text-red-500 mt-1">{mediaError}</p>
              )}

              {/* Or use URL */}
              <div className="mt-2">
                <label className="text-builder-xs text-gray-400">Or paste a URL</label>
                <input
                  type="text"
                  value={message.mediaUrl?.startsWith('data:') ? '' : (message.mediaUrl || '')}
                  onChange={(e) => update({ mediaUrl: e.target.value || undefined })}
                  placeholder="https://example.com/image.jpg"
                  className="mt-0.5 w-full text-builder-sm border border-builder-input-border rounded px-2 py-1"
                />
              </div>
            </CollapsibleSection>
          )}

          {message.sender === 'business' && (
            <CollapsibleSection title="Footer" defaultOpen={!!message.footer}>
              <div className="flex items-center justify-between mb-1">
                <label className="text-builder-xs text-builder-label">Optional footer text</label>
                <CharCount current={(message.footer || '').length} max={60} />
              </div>
              <input
                type="text"
                value={message.footer || ''}
                onChange={(e) => update({ footer: e.target.value || undefined })}
                placeholder="Footer text..."
                maxLength={60}
                className="w-full text-builder-base border border-builder-input-border rounded-lg px-2 py-1.5"
              />
            </CollapsibleSection>
          )}

          {message.sender === 'business' && (
            <CollapsibleSection
              title="Buttons"
              badge={message.buttons?.length ? `${message.buttons.length}` : undefined}
              defaultOpen={!!message.buttons?.length}
            >
              <ButtonEditor message={message} />
            </CollapsibleSection>
          )}

          {message.sender === 'business' && (
            <CollapsibleSection
              title="List Sections"
              badge={message.listSections?.length ? `${message.listSections.length}` : undefined}
              defaultOpen={!!message.listSections?.length}
            >
              <ListSectionEditor message={message} />
            </CollapsibleSection>
          )}
        </div>
      )}
    </div>
  );
}
