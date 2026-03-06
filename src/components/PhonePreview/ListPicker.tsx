import type { ListSection } from '../../types';
import { X } from 'lucide-react';

interface ListPickerProps {
  sections: ListSection[];
  onSelect: (title: string) => void;
  onClose: () => void;
}

export default function ListPicker({ sections, onSelect, onClose }: ListPickerProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-[375px] bg-white rounded-t-2xl max-h-[60%] overflow-y-auto animate-slide-up">
        <div className="sticky top-0 bg-white border-b px-4 py-3 flex items-center justify-between">
          <span className="font-semibold text-wa-text">Select an option</span>
          <button onClick={onClose}>
            <X size={20} className="text-wa-text-secondary" />
          </button>
        </div>
        {sections.map((section, sIdx) => (
          <div key={sIdx}>
            <div className="px-4 py-2 text-[13px] font-semibold text-wa-green bg-gray-50">
              {section.title}
            </div>
            {section.items.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelect(item.title)}
                className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100"
              >
                <div className="text-[14px] text-wa-text">{item.title}</div>
                {item.description && (
                  <div className="text-[12px] text-wa-text-secondary mt-0.5">{item.description}</div>
                )}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
