import { useState, useRef } from 'react';
import { useFlow } from '../../context/FlowContext';
import { useToast } from '../../context/ToastContext';
import { CheckCircle2, ChevronDown, ChevronRight, Upload, X } from 'lucide-react';

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB for avatars

export default function BusinessProfile() {
  const { state, dispatch } = useFlow();
  const { addToast } = useToast();
  const { businessProfile } = state;
  const [expanded, setExpanded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateProfile = (profile: Partial<typeof businessProfile>) => {
    dispatch({ type: 'SET_BUSINESS_PROFILE', profile });
  };

  const handleAvatarUpload = (file: File) => {
    if (file.size > MAX_FILE_SIZE) {
      addToast('Avatar file too large. Max 2MB.', 'error');
      return;
    }
    if (!file.type.startsWith('image/')) {
      addToast('Please upload an image file.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      updateProfile({ avatarUrl: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      {/* Collapsed view */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 text-left"
      >
        {expanded ? (
          <ChevronDown size={14} className="text-gray-400 shrink-0" />
        ) : (
          <ChevronRight size={14} className="text-gray-400 shrink-0" />
        )}

        {/* Avatar preview */}
        <div className="w-7 h-7 rounded-full bg-primary-50 flex items-center justify-center shrink-0 overflow-hidden">
          {businessProfile.avatarUrl ? (
            <img src={businessProfile.avatarUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <span className="text-builder-sm font-bold text-primary-600">
              {businessProfile.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-builder-base font-medium text-gray-800 truncate">{businessProfile.name || 'Business Name'}</span>
          {businessProfile.isVerified && <CheckCircle2 size={13} className="text-wa-verified shrink-0" />}
        </div>

        <span className="text-builder-xs text-gray-400 ml-auto shrink-0">
          {expanded ? 'Collapse' : 'Edit'}
        </span>
      </button>

      {/* Expanded editor */}
      {expanded && (
        <div className="mt-3 space-y-3 pl-6">
          {/* Avatar upload */}
          <div>
            <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">Avatar</label>
            <div className="mt-1 flex items-center gap-3">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors overflow-hidden border-2 border-dashed border-gray-300 relative group"
              >
                {businessProfile.avatarUrl ? (
                  <>
                    <img src={businessProfile.avatarUrl} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Upload size={14} className="text-white" />
                    </div>
                  </>
                ) : (
                  <Upload size={16} className="text-gray-400" />
                )}
              </div>
              {businessProfile.avatarUrl && (
                <button
                  onClick={() => updateProfile({ avatarUrl: undefined })}
                  className="text-builder-sm text-gray-400 hover:text-red-500 flex items-center gap-0.5"
                >
                  <X size={12} /> Remove
                </button>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleAvatarUpload(file);
                e.target.value = '';
              }}
            />
          </div>

          {/* Name */}
          <div>
            <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">Business Name</label>
            <input
              type="text"
              value={businessProfile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              placeholder="Business name"
              className="mt-1 w-full text-builder-base border border-builder-input-border rounded-lg px-2 py-1.5"
            />
          </div>

          {/* Verified toggle */}
          <label className="flex items-center gap-1.5 text-builder-sm text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              checked={businessProfile.isVerified}
              onChange={(e) => updateProfile({ isVerified: e.target.checked })}
              className="rounded border-gray-300"
            />
            <CheckCircle2 size={14} className="text-wa-verified" />
            Verified badge
          </label>

          {/* URL fallback */}
          <div>
            <label className="text-builder-xs text-gray-400">Or paste avatar URL</label>
            <input
              type="text"
              value={businessProfile.avatarUrl?.startsWith('data:') ? '' : (businessProfile.avatarUrl || '')}
              onChange={(e) => updateProfile({ avatarUrl: e.target.value || undefined })}
              placeholder="https://example.com/avatar.jpg"
              className="mt-0.5 w-full text-builder-sm border border-builder-input-border rounded px-2 py-1"
            />
          </div>
        </div>
      )}
    </div>
  );
}
