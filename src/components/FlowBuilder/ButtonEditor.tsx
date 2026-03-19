import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';
import type { Message, Button, ButtonType } from '../../types';
import { useFlow } from '../../context/FlowContext';

interface ButtonEditorProps {
  message: Message;
}

const CTA_PRESETS: { label: string; type: ButtonType }[] = [
  { label: 'Shop Now', type: 'cta_url' },
  { label: 'Buy Now', type: 'cta_url' },
  { label: 'Learn More', type: 'cta_url' },
  { label: 'Book Now', type: 'cta_url' },
  { label: 'Sign Up', type: 'cta_url' },
  { label: 'Get Quote', type: 'cta_url' },
  { label: 'Order Now', type: 'cta_url' },
  { label: 'View Details', type: 'cta_url' },
  { label: 'Contact Us', type: 'cta_phone' },
  { label: 'Call Now', type: 'cta_phone' },
];

export { CTA_PRESETS };

export default function ButtonEditor({ message }: ButtonEditorProps) {
  const { dispatch } = useFlow();
  const buttons = message.buttons || [];

  const update = (newButtons: Button[]) => {
    dispatch({ type: 'UPDATE_MESSAGE', id: message.id, updates: { buttons: newButtons } });
  };

  const addButton = () => {
    if (buttons.length >= 3) return;
    update([...buttons, { id: uuidv4(), type: 'quick_reply', label: 'Button' }]);
  };

  const updateButton = (idx: number, updates: Partial<Button>) => {
    const updated = buttons.map((b, i) => (i === idx ? { ...b, ...updates } : b));
    update(updated);
  };

  const removeButton = (idx: number) => {
    update(buttons.filter((_, i) => i !== idx));
  };

  const handlePresetChange = (idx: number, value: string) => {
    if (value === 'custom') return;
    const preset = CTA_PRESETS.find((p) => p.label === value);
    if (preset) {
      updateButton(idx, { type: preset.type, label: preset.label });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">
          Buttons ({buttons.length}/3)
        </label>
        {buttons.length < 3 && (
          <button
            onClick={addButton}
            className="text-primary-500 hover:text-primary-700 text-builder-sm flex items-center gap-0.5"
          >
            <Plus size={12} /> Add
          </button>
        )}
      </div>

      <div className="space-y-2">
        {buttons.map((btn, idx) => (
          <div key={btn.id} className="bg-white border border-builder-border rounded-lg p-2 space-y-1.5 hover:border-gray-300 transition-colors">
            <div>
              <select
                value={CTA_PRESETS.some((p) => p.label === btn.label) ? btn.label : 'custom'}
                onChange={(e) => handlePresetChange(idx, e.target.value)}
                className="w-full text-builder-sm border border-builder-input-border rounded px-1.5 py-1 bg-white mb-1.5"
              >
                <option value="custom">Custom</option>
                {CTA_PRESETS.map((p) => (
                  <option key={p.label} value={p.label}>{p.label}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <select
                value={btn.type}
                onChange={(e) => updateButton(idx, { type: e.target.value as ButtonType })}
                className="text-builder-sm border border-builder-input-border rounded px-1.5 py-1 bg-white"
              >
                <option value="quick_reply">Quick Reply</option>
                <option value="cta_url">URL CTA</option>
                <option value="cta_phone">Phone CTA</option>
              </select>
              <input
                type="text"
                value={btn.label}
                onChange={(e) => updateButton(idx, { label: e.target.value })}
                placeholder="Label"
                maxLength={20}
                className="flex-1 text-builder-sm border border-builder-input-border rounded px-2 py-1"
              />
              <span className={`text-builder-xs shrink-0 ${btn.label.length >= 20 ? 'text-red-500' : btn.label.length >= 17 ? 'text-amber-500' : 'text-gray-400'}`}>
                {btn.label.length}/20
              </span>
              <button onClick={() => removeButton(idx)} className="text-gray-300 hover:text-red-500">
                <Trash2 size={12} />
              </button>
            </div>
            {btn.type !== 'quick_reply' && (
              <input
                type="text"
                value={btn.value || ''}
                onChange={(e) => updateButton(idx, { value: e.target.value })}
                placeholder={btn.type === 'cta_url' ? 'https://...' : '+1234567890'}
                className="w-full text-builder-sm border border-builder-input-border rounded px-2 py-1"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
