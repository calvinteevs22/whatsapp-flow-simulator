import { useState } from 'react';
import { useFlow } from '../../context/FlowContext';
import { useToast } from '../../context/ToastContext';
import { filterTemplates } from '../../data/templates';
import type { TemplateCategory, Industry, FlowTemplate } from '../../types';
import TemplateCard from './TemplateCard';
import SavedTemplateCard from './SavedTemplateCard';
import IndustryFilter from './IndustryFilter';
import ConfirmDialog from '../common/ConfirmDialog';
import { BookOpen, FolderHeart } from 'lucide-react';

export default function TemplateLibrary() {
  const { state, dispatch } = useFlow();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState<'library' | 'my'>('library');
  const [category, setCategory] = useState<TemplateCategory | ''>('');
  const [industry, setIndustry] = useState<Industry | ''>('');
  const [pendingTemplate, setPendingTemplate] = useState<FlowTemplate | null>(null);
  const [pendingSavedId, setPendingSavedId] = useState<string | null>(null);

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

  const applySavedTemplate = (id: string) => {
    const saved = state.savedTemplates.find((t) => t.id === id);
    if (!saved) return;
    if (state.messages.length > 0) {
      setPendingSavedId(id);
    } else {
      doApplySaved(id);
    }
  };

  const doApplySaved = (id: string) => {
    const saved = state.savedTemplates.find((t) => t.id === id);
    if (!saved) return;
    dispatch({ type: 'SET_MESSAGES', messages: JSON.parse(JSON.stringify(saved.messages)) });
    dispatch({ type: 'SET_BUSINESS_PROFILE', profile: JSON.parse(JSON.stringify(saved.businessProfile)) });
    setPendingSavedId(null);
  };

  const deleteSavedTemplate = (id: string) => {
    dispatch({ type: 'DELETE_SAVED_TEMPLATE', id });
    addToast('Template deleted', 'info');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Tab bar */}
      <div className="flex border-b border-gray-200 shrink-0">
        <button
          onClick={() => setActiveTab('library')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium transition-colors ${
            activeTab === 'library'
              ? 'text-primary-600 border-b-2 border-primary-500'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <BookOpen size={15} />
          Library
        </button>
        <button
          onClick={() => setActiveTab('my')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium transition-colors ${
            activeTab === 'my'
              ? 'text-primary-600 border-b-2 border-primary-500'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <FolderHeart size={15} />
          My Templates
          {state.savedTemplates.length > 0 && (
            <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">
              {state.savedTemplates.length}
            </span>
          )}
        </button>
      </div>

      {activeTab === 'library' ? (
        <>
          {/* Category Tabs */}
          <div className="px-3 pt-3 shrink-0">
            <div className="flex gap-1.5 flex-wrap">
              {(['', 'marketing', 'utility', 'authentication'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat as TemplateCategory | '')}
                  className={`px-2.5 py-1 text-xs rounded-full font-medium transition-colors ${
                    category === cat
                      ? 'bg-primary-500 text-white'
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
        </>
      ) : (
        /* My Templates tab */
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {state.savedTemplates.length === 0 ? (
            <div className="text-center py-8">
              <FolderHeart size={32} className="text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No saved templates yet.</p>
              <p className="text-xs text-gray-400 mt-1">Save your current flow using the Save button.</p>
            </div>
          ) : (
            state.savedTemplates.map((t) => (
              <SavedTemplateCard
                key={t.id}
                template={t}
                onApply={() => applySavedTemplate(t.id)}
                onDelete={() => deleteSavedTemplate(t.id)}
              />
            ))
          )}
        </div>
      )}

      <ConfirmDialog
        open={!!pendingTemplate}
        title="Replace Current Flow?"
        message="This will replace your current flow with the selected template. Your existing messages will be lost."
        confirmLabel="Replace"
        onConfirm={() => pendingTemplate && doApply(pendingTemplate)}
        onCancel={() => setPendingTemplate(null)}
      />

      <ConfirmDialog
        open={!!pendingSavedId}
        title="Replace Current Flow?"
        message="This will replace your current flow with the saved template. Your existing messages will be lost."
        confirmLabel="Replace"
        onConfirm={() => pendingSavedId && doApplySaved(pendingSavedId)}
        onCancel={() => setPendingSavedId(null)}
      />
    </div>
  );
}
