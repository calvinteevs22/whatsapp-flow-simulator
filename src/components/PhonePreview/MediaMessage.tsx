import type { Message } from '../../types';
import { Image as ImageIcon, Play, FileText } from 'lucide-react';

interface MediaMessageProps {
  message: Message;
}

export default function MediaMessage({ message }: MediaMessageProps) {
  if (message.type === 'image') {
    return (
      <div className="rounded-md overflow-hidden mb-1 bg-gray-100">
        {message.mediaUrl ? (
          <img src={message.mediaUrl} alt="" className="w-full max-w-[264px] object-cover" />
        ) : (
          <div className="w-full h-[160px] flex items-center justify-center bg-gray-200">
            <ImageIcon size={40} className="text-gray-400" />
          </div>
        )}
      </div>
    );
  }

  if (message.type === 'video') {
    return (
      <div className="rounded-md overflow-hidden mb-1 bg-gray-200 w-full h-[160px] flex items-center justify-center relative">
        <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
          <Play size={24} className="text-white fill-white ml-1" />
        </div>
        <div className="absolute bottom-2 left-2 text-[11px] text-white bg-black/50 rounded px-1.5 py-0.5">
          0:30
        </div>
      </div>
    );
  }

  if (message.type === 'document') {
    return (
      <div className="rounded-md bg-gray-100 p-3 mb-1 flex items-center gap-3">
        <FileText size={32} className="text-wa-link shrink-0" />
        <div className="min-w-0">
          <div className="text-[13px] text-wa-text truncate font-medium">
            {message.content || 'document.pdf'}
          </div>
          <div className="text-[11px] text-wa-text-secondary">PDF • 2 pages</div>
        </div>
      </div>
    );
  }

  return null;
}
