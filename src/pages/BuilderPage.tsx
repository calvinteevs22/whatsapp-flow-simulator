import { ArrowLeft, MessageSquareMore } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/Layout/AppLayout';
import PhoneFrame from '../components/PhonePreview/PhoneFrame';
import ChatHeader from '../components/PhonePreview/ChatHeader';
import ChatBody from '../components/PhonePreview/ChatBody';
import ChatInput from '../components/PhonePreview/ChatInput';
import PlaybackControls from '../components/PhonePreview/PlaybackControls';
import FlowPanel from '../components/FlowBuilder/FlowPanel';
import ExportButton from '../components/Export/ExportButton';
import PageTransition from '../components/Layout/PageTransition';

function AppHeader() {
  const navigate = useNavigate();

  return (
    <div className="relative bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
      {/* Gradient brand stripe */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary-400 via-wa-green to-primary-600" />
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/')}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 via-primary-500 to-primary-700 flex items-center justify-center shadow-sm">
            <MessageSquareMore size={18} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-gray-900 text-sm leading-tight">WhatsApp Flow Simulator</h1>
            <p className="text-builder-xs text-gray-400">Build realistic WhatsApp conversation flows</p>
          </div>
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

export default function BuilderPage() {
  return (
    <PageTransition>
      <AppLayout
        header={<AppHeader />}
        left={<PhonePreview />}
        center={<FlowPanel />}
      />
    </PageTransition>
  );
}
