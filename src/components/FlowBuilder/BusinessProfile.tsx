import { useFlow } from '../../context/FlowContext';
import { CheckCircle2 } from 'lucide-react';

export default function BusinessProfile() {
  const { state, dispatch } = useFlow();
  const { businessProfile } = state;

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Business Profile</h3>

      <div className="flex gap-2">
        <div className="flex-1">
          <input
            type="text"
            value={businessProfile.name}
            onChange={(e) =>
              dispatch({ type: 'SET_BUSINESS_PROFILE', profile: { name: e.target.value } })
            }
            placeholder="Business name"
            className="w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5"
          />
        </div>
        <label className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={businessProfile.isVerified}
            onChange={(e) =>
              dispatch({ type: 'SET_BUSINESS_PROFILE', profile: { isVerified: e.target.checked } })
            }
            className="rounded border-gray-300"
          />
          <CheckCircle2 size={14} className="text-wa-verified" />
          Verified
        </label>
      </div>

      <div>
        <input
          type="text"
          value={businessProfile.avatarUrl || ''}
          onChange={(e) =>
            dispatch({ type: 'SET_BUSINESS_PROFILE', profile: { avatarUrl: e.target.value || undefined } })
          }
          placeholder="Avatar URL (optional)"
          className="w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5"
        />
      </div>
    </div>
  );
}
