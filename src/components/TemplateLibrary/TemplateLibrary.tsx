import { useState } from 'react';
import { useFlow } from '../../context/FlowContext';
import { filterTemplates } from '../../data/templates';
import type { TemplateCategory, Industry, FlowTemplate } from '../../types';
import TemplateCard from './TemplateCard';
import IndustryFilter from './IndustryFilter';
import ConfirmDialog from '../common/ConfirmDialog';

export default function TemplateLibrary() {
  const { state, dispatch } = useFlow();
  const [category, setCategory] = useState<TemplateCategory | ''>('');
  const [industry, setIndustry] = useState<Industry | ''>('');
  const [pendingTemplate, setPendingTemplate] = useState<FlowTemplate | null>(null);

  const filtered = filterTemplates(category || undefined, industry || undefined);

  const applyTemplate = (template: FlowTemplate) => {
    if (state.messages.length > 0) {
      setPendingTemplate(template);
    } else {
      doApply(template);
    }
  };

  const doApply = (template: FlowTemplate) => {
    dispatch({ type: 'SET_MESSAGES', messages: template.messages });
    dispatch({ type: 'SET_BUSINESS_PROFILE', profile: template.businessProfile });
    setPendingTemplate(null);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Category Tabs */}
      <div className="px-3 pt-3 shrink-0">
        <div className="flex gap-1.5 flex-wrap">
          {(['', 'marketing', 'utility', 'authentication'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat as TemplateCategory | '')}
              className={`px-2.5 py-1 text-xs rounded-full font-medium transition-colors ${
                category === cat
                  ? 'bg-wa-header text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat === '' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Industry Filter */}
      <div className="px-3 pt-2 shrink-0">
        <IndustryFilter value={industry} onChange={setIndustry} />
      </div>

      {/* Template Count */}
      <div className="px-3 pt-2 shrink-0">
        <p className="text-xs text-gray-400">
          {filtered.length} {filtered.length === 1 ? 'template' : 'templates'}
        </p>
      </div>

      {/* Template Grid */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filtered.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No templates match your filters.</p>
        ) : (
          filtered.map((t) => (
            <TemplateCard key={t.id} template={t} onApply={() => applyTemplate(t)} />
          ))
        )}
      </div>

      <ConfirmDialog
        open={!!pendingTemplate}
        title="Replace Current Flow?"
        message="This will replace your current flow with the selected template. Your existing messages will be lost."
        confirmLabel="Replace"
        onConfirm={() => pendingTemplate && doApply(pendingTemplate)}
        onCancel={() => setPendingTemplate(null)}
      />
    </div>
  );
}
