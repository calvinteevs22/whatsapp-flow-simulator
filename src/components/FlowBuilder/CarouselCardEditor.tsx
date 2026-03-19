import { useState, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Upload, Trash2, Plus, X } from 'lucide-react';
import type { CarouselCard, Button, ButtonType } from '../../types';
import { CTA_PRESETS } from './ButtonEditor';

interface CarouselCardEditorProps {
  card: CarouselCard;
  index: number;
  canDelete: boolean;
  onChange: (updated: CarouselCard) => void;
  onDelete: () => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function CarouselCardEditor({ card, index, canDelete, onChange, onDelete }: CarouselCardEditorProps) {
  const [mediaError, setMediaError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof CarouselCard>(key: K, value: CarouselCard[K]) => {
    onChange({ ...card, [key]: value });
  };

  const handleFileUpload = (file: File) => {
    setMediaError('');
    if (file.size > MAX_FILE_SIZE) {
      setMediaError('File too large. Max 5MB.');
      return;
    }
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');
    if (!isImage && !isVideo) {
      setMediaError('Only image and video files.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      onChange({
        ...card,
        mediaUrl: e.target?.result as string,
        mediaType: isImage ? 'image' : 'video',
      });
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

  const updateButton = (idx: number, updates: Partial<Button>) => {
    const newButtons = card.buttons.map((b, i) => (i === idx ? { ...b, ...updates } : b));
    updateField('buttons', newButtons);
  };

  const addButton = () => {
    if (card.buttons.length >= 2) return;
    updateField('buttons', [...card.buttons, { id: uuidv4(), type: 'cta_url' as ButtonType, label: 'Shop Now' }]);
  };

  const removeButton = (idx: number) => {
    updateField('buttons', card.buttons.filter((_, i) => i !== idx));
  };

  const handlePresetChange = (idx: number, value: string) => {
    if (value === 'custom') return;
    const preset = CTA_PRESETS.find((p) => p.label === value);
    if (preset) {
      updateButton(idx, { type: preset.type, label: preset.label });
    }
  };

  return (
    <div className="border border-builder-border rounded-lg p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-builder-sm font-semibold text-gray-600">Card {index + 1}</span>
        {canDelete && (
          <button onClick={onDelete} className="text-gray-300 hover:text-red-500">
            <Trash2 size={14} />
          </button>
        )}
      </div>

      {/* Media upload */}
      {card.mediaUrl ? (
        <div className="relative inline-block">
          {card.mediaType === 'video' ? (
            <video src={card.mediaUrl} className="w-full h-20 object-cover rounded border border-builder-border" />
          ) : (
            <img src={card.mediaUrl} alt="" className="w-full h-20 object-cover rounded border border-builder-border" />
          )}
          <button
            onClick={() => onChange({ ...card, mediaUrl: undefined, mediaType: undefined })}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
          >
            <X size={10} />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-builder-border rounded p-2 text-center cursor-pointer hover:border-primary-400 hover:bg-gray-50 transition-colors"
        >
          <div className="flex flex-col items-center gap-0.5">
            <Upload size={14} className="text-gray-400" />
            <span className="text-builder-xs text-gray-500">Image / Video</span>
          </div>
        </div>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={handleFileChange}
      />
      {mediaError && <p className="text-builder-xs text-red-500">{mediaError}</p>}

      {/* Title */}
      <div>
        <div className="flex items-center justify-between">
          <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">Title</label>
          <span className={`text-builder-xs ${card.title.length >= 60 ? 'text-red-500' : card.title.length >= 54 ? 'text-amber-500' : 'text-gray-400'}`}>
            {card.title.length}/60
          </span>
        </div>
        <input
          type="text"
          value={card.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="Card title..."
          maxLength={60}
          className="mt-0.5 w-full text-builder-sm border border-builder-input-border rounded px-2 py-1"
        />
      </div>

      {/* Body */}
      <div>
        <div className="flex items-center justify-between">
          <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">Body</label>
          <span className={`text-builder-xs ${card.body.length >= 160 ? 'text-red-500' : card.body.length >= 144 ? 'text-amber-500' : 'text-gray-400'}`}>
            {card.body.length}/160
          </span>
        </div>
        <textarea
          value={card.body}
          onChange={(e) => updateField('body', e.target.value)}
          placeholder="Card description..."
          maxLength={160}
          rows={2}
          className="mt-0.5 w-full text-builder-sm border border-builder-input-border rounded px-2 py-1 resize-none"
        />
      </div>

      {/* Price */}
      <div>
        <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">Price (optional)</label>
        <div className="mt-0.5 flex items-center gap-1">
          <span className="text-builder-sm text-gray-500">$</span>
          <input
            type="text"
            value={card.price || ''}
            onChange={(e) => updateField('price', e.target.value || undefined)}
            placeholder="0.00"
            className="flex-1 text-builder-sm border border-builder-input-border rounded px-2 py-1"
          />
        </div>
      </div>

      {/* CTA Buttons (max 2) */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">
            CTAs ({card.buttons.length}/2)
          </label>
          {card.buttons.length < 2 && (
            <button onClick={addButton} className="text-primary-500 hover:text-primary-700 text-builder-xs flex items-center gap-0.5">
              <Plus size={10} /> Add
            </button>
          )}
        </div>
        <div className="space-y-1.5">
          {card.buttons.map((btn, idx) => (
            <div key={btn.id} className="bg-white border border-builder-border rounded p-1.5 space-y-1 hover:border-gray-300 transition-colors">
              <select
                value={CTA_PRESETS.some((p) => p.label === btn.label) ? btn.label : 'custom'}
                onChange={(e) => handlePresetChange(idx, e.target.value)}
                className="w-full text-builder-xs border border-builder-input-border rounded px-1 py-0.5 bg-white"
              >
                <option value="custom">Custom</option>
                {CTA_PRESETS.map((p) => (
                  <option key={p.label} value={p.label}>{p.label}</option>
                ))}
              </select>
              <div className="flex gap-1">
                <select
                  value={btn.type}
                  onChange={(e) => updateButton(idx, { type: e.target.value as ButtonType })}
                  className="text-builder-xs border border-builder-input-border rounded px-1 py-0.5 bg-white"
                >
                  <option value="cta_url">URL</option>
                  <option value="cta_phone">Phone</option>
                  <option value="quick_reply">Reply</option>
                </select>
                <input
                  type="text"
                  value={btn.label}
                  onChange={(e) => updateButton(idx, { label: e.target.value })}
                  placeholder="Label"
                  maxLength={20}
                  className="flex-1 text-builder-xs border border-builder-input-border rounded px-1.5 py-0.5"
                />
                <button onClick={() => removeButton(idx)} className="text-gray-300 hover:text-red-500">
                  <Trash2 size={10} />
                </button>
              </div>
              {btn.type !== 'quick_reply' && (
                <input
                  type="text"
                  value={btn.value || ''}
                  onChange={(e) => updateButton(idx, { value: e.target.value })}
                  placeholder={btn.type === 'cta_url' ? 'https://...' : '+1234567890'}
                  className="w-full text-builder-xs border border-builder-input-border rounded px-1.5 py-0.5"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
