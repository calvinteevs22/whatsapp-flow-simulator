import type { Button } from '../../types';
import { ExternalLink, Phone as PhoneIcon } from 'lucide-react';

interface ButtonGroupProps {
  buttons: Button[];
  onQuickReply: (label: string) => void;
}

export default function ButtonGroup({ buttons, onQuickReply }: ButtonGroupProps) {
  const quickReplies = buttons.filter((b) => b.type === 'quick_reply');
  const ctaButtons = buttons.filter((b) => b.type !== 'quick_reply');

  return (
    <div className="mt-1 max-w-[78%] w-full space-y-1">
      {/* CTA buttons stack vertically */}
      {ctaButtons.map((btn) => (
        <button
          key={btn.id}
          onClick={() => onQuickReply(btn.label)}
          className="w-full bg-white rounded-lg px-3 py-2.5 text-wa-link text-[14px] font-medium shadow-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors"
          title={btn.value ? `Would open: ${btn.value}` : undefined}
        >
          {btn.type === 'cta_url' && <ExternalLink size={14} />}
          {btn.type === 'cta_phone' && <PhoneIcon size={14} />}
          {btn.label}
        </button>
      ))}

      {/* Quick replies in a row */}
      {quickReplies.length > 0 && (
        <div className="flex gap-1">
          {quickReplies.map((btn) => (
            <button
              key={btn.id}
              onClick={() => onQuickReply(btn.label)}
              className="flex-1 bg-white rounded-lg px-2 py-2.5 text-wa-link text-[14px] font-medium shadow-sm hover:bg-gray-50 transition-colors truncate"
            >
              {btn.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
