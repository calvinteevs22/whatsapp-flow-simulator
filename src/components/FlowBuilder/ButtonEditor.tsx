import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';
import type { Message, Button, ButtonType } from '../../types';
import { useFlow } from '../../context/FlowContext';

interface ButtonEditorProps {
  message: Message;
}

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

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
          Buttons ({buttons.length}/3)
        </label>
        {buttons.length < 3 && (
          <button
            onClick={addButton}
            className="text-wa-link hover:text-wa-header text-xs flex items-center gap-0.5"
          >
            <Plus size={12} /> Add
          </button>
        )}
      </div>

      <div className="space-y-2">
        {buttons.map((btn, idx) => (
          <div key={btn.id} className="border border-gray-200 rounded-lg p-2 space-y-1.5">
            <div className="flex gap-2">
              <select
                value={btn.type}
                onChange={(e) => updateButton(idx, { type: e.target.value as ButtonType })}
                className="text-xs border border-gray-200 rounded px-1.5 py-1 bg-white"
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
                className="flex-1 text-xs border border-gray-200 rounded px-2 py-1"
              />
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
                className="w-full text-xs border border-gray-200 rounded px-2 py-1"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
