import { Trash2, Clock, MessageSquare } from 'lucide-react';
import type { SavedTemplate } from '../../types';

interface SavedTemplateCardProps {
  template: SavedTemplate;
  onApply: () => void;
  onDelete: () => void;
}

export default function SavedTemplateCard({ template, onApply, onDelete }: SavedTemplateCardProps) {
  const savedDate = new Date(template.savedAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="border border-gray-200 rounded-lg p-3 hover:border-gray-300 transition-colors group">
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-gray-800 truncate">{template.name}</h3>
          <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Clock size={11} />
              {savedDate}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare size={11} />
              {template.messages.length} messages
            </span>
          </div>
          {template.businessProfile.name && (
            <p className="text-xs text-gray-500 mt-1 truncate">{template.businessProfile.name}</p>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-red-500 p-1"
          title="Delete template"
        >
          <Trash2 size={14} />
        </button>
      </div>
      <button
        onClick={onApply}
        className="mt-2 text-xs font-medium text-primary-500 hover:text-primary-700 transition-colors"
      >
        Use Template
      </button>
    </div>
  );
}
