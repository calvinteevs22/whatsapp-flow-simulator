import { useState } from 'react';
import type { Message } from '../../types';
import { Image as ImageIcon, Play, FileText, AlertCircle } from 'lucide-react';

interface MediaMessageProps {
  message: Message;
}

export default function MediaMessage({ message }: MediaMessageProps) {
  const [imgError, setImgError] = useState(false);

  if (message.type === 'image') {
    return (
      <div className="rounded-md overflow-hidden mb-1 bg-gray-100">
        {message.mediaUrl && !imgError ? (
          <img
            src={message.mediaUrl}
            alt=""
            className="w-full max-w-[264px] object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-[160px] flex flex-col items-center justify-center bg-gray-200 gap-1">
            {imgError ? (
              <>
                <AlertCircle size={24} className="text-gray-400" />
                <span className="text-[10px] text-gray-400">Image failed to load</span>
              </>
            ) : (
              <ImageIcon size={40} className="text-gray-400" />
            )}
          </div>
        )}
      </div>
    );
  }

  if (message.type === 'video') {
    return (
      <div className="rounded-md overflow-hidden mb-1 bg-gray-200">
        {message.mediaUrl ? (
          <div className="relative w-full max-w-[264px]" style={{ maxHeight: 200 }}>
            <video
              src={message.mediaUrl}
              className="w-full h-full object-cover"
              muted
              playsInline
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
                <Play size={24} className="text-white fill-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-2 left-2 text-[11px] text-white bg-black/50 rounded px-1.5 py-0.5">
              Video
            </div>
          </div>
        ) : (
          <div className="w-full h-[160px] flex items-center justify-center relative">
            <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center">
              <Play size={24} className="text-white fill-white ml-1" />
            </div>
            <div className="absolute bottom-2 left-2 text-[11px] text-white bg-black/50 rounded px-1.5 py-0.5">
              Video
            </div>
          </div>
        )}
      </div>
    );
  }

  if (message.type === 'document') {
    const filename = message.content || 'document.pdf';
    const ext = filename.split('.').pop()?.toUpperCase() || 'FILE';
    return (
      <div className="rounded-md bg-gray-100 p-3 mb-1 flex items-center gap-3">
        <FileText size={32} className="text-wa-link shrink-0" />
        <div className="min-w-0">
          <div className="text-[13px] text-wa-text truncate font-medium">
            {filename}
          </div>
          <div className="text-[11px] text-wa-text-secondary">{ext} document</div>
        </div>
      </div>
    );
  }

  return null;
}
