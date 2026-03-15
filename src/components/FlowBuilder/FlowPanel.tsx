import { useState, useEffect, useRef } from 'react';
import { LayoutGrid } from 'lucide-react';
import { useFlow } from '../../context/FlowContext';
import MessageList from './MessageList';
import BusinessProfile from './BusinessProfile';
import AddMessageMenu from './AddMessageMenu';
import MessageEditor from './MessageEditor';
import TemplateDrawer from '../TemplateLibrary/TemplateDrawer';

export default function FlowPanel() {
  const { state } = useFlow();
  const selectedMessage = state.messages.find((m) => m.id === state.selectedMessageId);
  const [showTemplates, setShowTemplates] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  // Scroll editor into view when a message is selected
  useEffect(() => {
    if (state.selectedMessageId && editorRef.current) {
      setTimeout(() => {
        editorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  }, [state.selectedMessageId]);

  return (
    <div className="h-full flex flex-col bg-white border-x border-gray-200">
      <div className="px-4 py-3 border-b border-gray-200 shrink-0 flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-900">Flow Builder</h2>
          <p className="text-xs text-gray-500 mt-0.5">{state.messages.length} messages in flow</p>
        </div>
        <button
          onClick={() => setShowTemplates(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <LayoutGrid size={14} />
          Templates
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <BusinessProfile />
        </div>

        <div className="border-t border-gray-100">
          <div className="px-4 py-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Messages</span>
            <AddMessageMenu />
          </div>
          <MessageList />
        </div>

        {selectedMessage && (
          <div ref={editorRef} className="border-t border-gray-200 p-4">
            <MessageEditor key={selectedMessage.id} message={selectedMessage} />
          </div>
        )}
      </div>

      <TemplateDrawer open={showTemplates} onClose={() => setShowTemplates(false)} />
    </div>
  );
}
