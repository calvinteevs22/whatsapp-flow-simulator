import { MessageSquare } from 'lucide-react';
import type { FlowTemplate } from '../../types';
import { industryIcons, categoryColors } from '../../data/industryMeta';

interface TemplateCardProps {
  template: FlowTemplate;
  onApply: () => void;
}

export default function TemplateCard({ template, onApply }: TemplateCardProps) {
  const Icon = industryIcons[template.industry] || MessageSquare;

  return (
    <div className="border border-gray-200 rounded-lg p-3 hover:border-primary-300 hover:shadow-sm transition-all group">
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
          <Icon size={16} className="text-primary-600" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <h4 className="text-sm font-semibold text-gray-800 truncate">{template.name}</h4>
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium shrink-0 ${categoryColors[template.category]}`}>
              {template.category}
            </span>
          </div>
          <p className="text-xs text-gray-500 line-clamp-2">{template.description}</p>
          <div className="mt-1.5 bg-gray-50 rounded px-2 py-1.5 text-[11px] text-gray-600 line-clamp-2">
            {template.messages[0]?.content.substring(0, 120)}
            {(template.messages[0]?.content.length || 0) > 120 ? '...' : ''}
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-[10px] text-gray-400">
              {template.messages.length} messages &middot; {template.businessProfile.name}
            </span>
            <button
              onClick={onApply}
              className="text-xs text-primary-500 hover:text-primary-700 font-medium transition-colors"
            >
              Use Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
