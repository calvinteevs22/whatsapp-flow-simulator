import { Camera, Mic, Smile } from 'lucide-react';

export default function ChatInput() {
  return (
    <div className="bg-wa-chat-bg px-2 py-1.5 flex items-center gap-2 shrink-0 pb-6">
      <div className="flex-1 bg-white rounded-full px-3 py-2 flex items-center gap-2">
        <Smile size={20} className="text-wa-text-secondary shrink-0" />
        <span className="text-wa-text-secondary text-sm flex-1">Type a message</span>
        <Camera size={20} className="text-wa-text-secondary shrink-0" />
      </div>
      <div className="w-10 h-10 rounded-full bg-wa-teal flex items-center justify-center shrink-0">
        <Mic size={20} className="text-white" />
      </div>
    </div>
  );
}
