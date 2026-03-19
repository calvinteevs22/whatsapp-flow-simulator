import { useState } from 'react';
import { LayoutGrid, Save, Sparkles } from 'lucide-react';
import { useFlow } from '../../context/FlowContext';
import { useToast } from '../../context/ToastContext';
import MessageList from './MessageList';
import BusinessProfile from './BusinessProfile';
import AddMessageMenu from './AddMessageMenu';
import MessageEditor from './MessageEditor';
import TemplateDrawer from '../TemplateLibrary/TemplateDrawer';
import AIFlowModal from '../AIFlowBuilder/AIFlowModal';

export default function FlowPanel() {
  const { state, dispatch } = useFlow();
  const { addToast } = useToast();
  const selectedMessage = state.messages.find((m) => m.id === state.selectedMessageId);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [saveName, setSaveName] = useState('');

  const handleSave = () => {
    const name = saveName.trim();
    if (!name) return;
    dispatch({ type: 'SAVE_TEMPLATE', name });
    addToast(`Template "${name}" saved`, 'success');
    setSaveName('');
    setShowSaveDialog(false);
  };

  return (
    <div className="h-full flex flex-col bg-white border-x border-gray-200">
      <div className="px-4 py-3 border-b border-gray-200 shrink-0 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-900">Flow Builder</h2>
          <p className="text-builder-sm text-gray-500 mt-0.5">{state.messages.length} messages in flow</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAIModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-builder-base font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
          >
            <Sparkles size={14} />
            AI
          </button>
          <button
            onClick={() => setShowSaveDialog(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-builder-base font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Save size={14} />
            Save
          </button>
          <button
            onClick={() => setShowTemplates(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-builder-base font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <LayoutGrid size={14} />
            Templates
          </button>
        </div>
      </div>

      {/* Split panel layout */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Top half: message list */}
        <div className="flex-1 min-h-0 overflow-y-auto border-b border-gray-200">
          <div className="p-4">
            <BusinessProfile />
          </div>

          <div className="border-t border-gray-100">
            <div className="px-4 py-2 flex items-center justify-between">
              <span className="text-builder-sm font-semibold text-gray-500 uppercase tracking-wider">Messages</span>
              <AddMessageMenu />
            </div>
            <MessageList />
          </div>
        </div>

        {/* Bottom half: editor */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          {selectedMessage ? (
            <div className="p-4">
              <MessageEditor key={selectedMessage.id} message={selectedMessage} />
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-builder-base text-gray-400">
              Select a message to edit
            </div>
          )}
        </div>
      </div>

      {/* Save template dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowSaveDialog(false)} />
          <div className="relative bg-white rounded-xl shadow-xl max-w-sm w-full mx-4 animate-fade-in p-4">
            <h3 className="font-semibold text-gray-900 text-sm mb-3">Save Template</h3>
            <input
              type="text"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder="Template name..."
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 mb-3"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowSaveDialog(false)}
                className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!saveName.trim()}
                className="px-3 py-1.5 text-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <TemplateDrawer open={showTemplates} onClose={() => setShowTemplates(false)} />

      {showAIModal && <AIFlowModal onClose={() => setShowAIModal(false)} />}
    </div>
  );
}
