import { useFlow } from '../../context/FlowContext';
import MessageList from './MessageList';
import BusinessProfile from './BusinessProfile';
import AddMessageMenu from './AddMessageMenu';
import MessageEditor from './MessageEditor';

export default function FlowPanel() {
  const { state } = useFlow();
  const selectedMessage = state.messages.find((m) => m.id === state.selectedMessageId);

  return (
    <div className="h-full flex flex-col bg-white border-x border-gray-200">
      <div className="px-4 py-3 border-b border-gray-200 shrink-0">
        <h2 className="font-semibold text-gray-900">Flow Builder</h2>
        <p className="text-xs text-gray-500 mt-0.5">{state.messages.length} messages in flow</p>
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
          <div className="border-t border-gray-200 p-4">
            <MessageEditor message={selectedMessage} />
          </div>
        )}
      </div>
    </div>
  );
}
