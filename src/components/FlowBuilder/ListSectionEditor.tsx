import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';
import type { Message, ListSection } from '../../types';
import { useFlow } from '../../context/FlowContext';

interface ListSectionEditorProps {
  message: Message;
}

export default function ListSectionEditor({ message }: ListSectionEditorProps) {
  const { dispatch } = useFlow();
  const sections = message.listSections || [];

  const update = (newSections: ListSection[], extraUpdates?: Partial<Message>) => {
    dispatch({
      type: 'UPDATE_MESSAGE',
      id: message.id,
      updates: { listSections: newSections, ...extraUpdates },
    });
  };

  const addSection = () => {
    update([...sections, { title: 'New Section', items: [{ id: uuidv4(), title: 'Option 1' }] }]);
  };

  const removeSection = (idx: number) => {
    update(sections.filter((_, i) => i !== idx));
  };

  const updateSectionTitle = (idx: number, title: string) => {
    update(sections.map((s, i) => (i === idx ? { ...s, title } : s)));
  };

  const addItem = (sectionIdx: number) => {
    update(
      sections.map((s, i) =>
        i === sectionIdx
          ? { ...s, items: [...s.items, { id: uuidv4(), title: `Option ${s.items.length + 1}` }] }
          : s
      )
    );
  };

  const removeItem = (sectionIdx: number, itemIdx: number) => {
    update(
      sections.map((s, i) =>
        i === sectionIdx ? { ...s, items: s.items.filter((_, j) => j !== itemIdx) } : s
      )
    );
  };

  const updateItem = (sectionIdx: number, itemIdx: number, updates: { title?: string; description?: string }) => {
    update(
      sections.map((s, i) =>
        i === sectionIdx
          ? { ...s, items: s.items.map((item, j) => (j === itemIdx ? { ...item, ...updates } : item)) }
          : s
      )
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">
          List Sections ({sections.length})
        </label>
        <button
          onClick={addSection}
          className="text-primary-500 hover:text-primary-700 text-builder-sm flex items-center gap-0.5"
        >
          <Plus size={12} /> Add Section
        </button>
      </div>

      {sections.length > 0 && (
        <div className="mb-2">
          <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">Button Label</label>
          <input
            type="text"
            value={message.listButtonLabel || ''}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_MESSAGE',
                id: message.id,
                updates: { listButtonLabel: e.target.value || undefined },
              })
            }
            placeholder="Select an option"
            className="mt-1 w-full text-builder-sm border border-builder-input-border rounded px-2 py-1"
          />
        </div>
      )}

      <div className="space-y-3">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="bg-builder-section-bg rounded-lg p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <input
                type="text"
                value={section.title}
                onChange={(e) => updateSectionTitle(sIdx, e.target.value)}
                className="flex-1 text-builder-sm font-medium border border-builder-input-border rounded px-2 py-1 bg-white"
                placeholder="Section title"
              />
              <button onClick={() => removeSection(sIdx)} className="text-gray-300 hover:text-red-500">
                <Trash2 size={12} />
              </button>
            </div>

            <div className="space-y-1 ml-2">
              {section.items.map((item, iIdx) => (
                <div key={item.id} className="flex items-start gap-1 bg-white border border-builder-border rounded p-1.5">
                  <div className="flex-1 space-y-0.5">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => updateItem(sIdx, iIdx, { title: e.target.value })}
                      className="w-full text-builder-sm border border-builder-input-border rounded px-2 py-0.5"
                      placeholder="Item title"
                    />
                    <input
                      type="text"
                      value={item.description || ''}
                      onChange={(e) => updateItem(sIdx, iIdx, { description: e.target.value || undefined })}
                      className="w-full text-builder-xs border border-gray-100 rounded px-2 py-0.5 text-gray-500"
                      placeholder="Description (optional)"
                    />
                  </div>
                  <button onClick={() => removeItem(sIdx, iIdx)} className="mt-1 text-gray-300 hover:text-red-500">
                    <Trash2 size={10} />
                  </button>
                </div>
              ))}
              <button
                onClick={() => addItem(sIdx)}
                className="text-builder-xs text-primary-500 hover:text-primary-700 flex items-center gap-0.5"
              >
                <Plus size={10} /> Add Item
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
