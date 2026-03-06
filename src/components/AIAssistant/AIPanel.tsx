import { useState } from 'react';
import AIChat from './AIChat';
import TemplateLibrary from './TemplateLibrary';
import { Bot, LayoutGrid } from 'lucide-react';

export default function AIPanel() {
  const [tab, setTab] = useState<'ai' | 'templates'>('templates');

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex border-b border-gray-200 shrink-0">
        <button
          onClick={() => setTab('ai')}
          className={`flex-1 px-4 py-3 text-sm font-medium flex items-center justify-center gap-1.5 transition-colors
            ${tab === 'ai' ? 'text-wa-header border-b-2 border-wa-header' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <Bot size={16} /> AI Assistant
        </button>
        <button
          onClick={() => setTab('templates')}
          className={`flex-1 px-4 py-3 text-sm font-medium flex items-center justify-center gap-1.5 transition-colors
            ${tab === 'templates' ? 'text-wa-header border-b-2 border-wa-header' : 'text-gray-500 hover:text-gray-700'}`}
        >
          <LayoutGrid size={16} /> Templates
        </button>
      </div>

      <div className="flex-1 overflow-hidden">
        {tab === 'ai' ? <AIChat /> : <TemplateLibrary />}
      </div>
    </div>
  );
}
