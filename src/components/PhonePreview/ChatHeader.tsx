import { ArrowLeft, Phone, MoreVertical, CheckCircle2 } from 'lucide-react';
import { useFlow } from '../../context/FlowContext';

export default function ChatHeader() {
  const { state } = useFlow();
  const { businessProfile } = state;

  return (
    <div className="bg-wa-header text-white px-3 pt-10 pb-2 flex items-center gap-3 shrink-0">
      <ArrowLeft size={20} className="opacity-80" />
      <div className="w-9 h-9 rounded-full bg-wa-teal flex items-center justify-center text-sm font-semibold shrink-0 overflow-hidden">
        {businessProfile.avatarUrl ? (
          <img src={businessProfile.avatarUrl} alt="" className="w-full h-full object-cover" />
        ) : (
          businessProfile.name.charAt(0).toUpperCase()
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <span className="font-semibold text-sm truncate">{businessProfile.name}</span>
          {businessProfile.isVerified && (
            <CheckCircle2 size={14} className="text-wa-verified shrink-0 fill-wa-verified stroke-white" />
          )}
        </div>
        <div className="text-[11px] opacity-70">online</div>
      </div>
      <Phone size={18} className="opacity-80" />
      <MoreVertical size={18} className="opacity-80" />
    </div>
  );
}
