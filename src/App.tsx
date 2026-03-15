import { FlowProvider } from './context/FlowContext';
import { ToastProvider } from './context/ToastContext';
import AppLayout from './components/Layout/AppLayout';
import PhoneFrame from './components/PhonePreview/PhoneFrame';
import ChatHeader from './components/PhonePreview/ChatHeader';
import ChatBody from './components/PhonePreview/ChatBody';
import ChatInput from './components/PhonePreview/ChatInput';
import PlaybackControls from './components/PhonePreview/PlaybackControls';
import FlowPanel from './components/FlowBuilder/FlowPanel';
import ExportButton from './components/Export/ExportButton';
import ToastContainer from './components/common/ToastContainer';
import { MessageSquareMore } from 'lucide-react';

function AppHeader() {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-wa-green flex items-center justify-center">
          <MessageSquareMore size={18} className="text-white" />
        </div>
        <div>
          <h1 className="font-bold text-gray-900 text-sm leading-tight">WhatsApp Flow Simulator</h1>
          <p className="text-builder-xs text-gray-400">Build realistic WhatsApp conversation flows</p>
        </div>
      </div>
      <ExportButton />
    </div>
  );
}

function PhonePreview() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 min-h-0">
        <PhoneFrame id="phone-preview">
          <ChatHeader />
          <ChatBody />
          <ChatInput />
        </PhoneFrame>
      </div>
      <div className="shrink-0">
        <PlaybackControls />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <FlowProvider>
      <ToastProvider>
        <AppLayout
          header={<AppHeader />}
          left={<PhonePreview />}
          center={<FlowPanel />}
        />
        <ToastContainer />
      </ToastProvider>
    </FlowProvider>
  );
}
