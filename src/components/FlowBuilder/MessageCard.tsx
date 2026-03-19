import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2, Copy, Building2, User } from 'lucide-react';
import type { Message } from '../../types';
import { useFlow } from '../../context/FlowContext';
import { getMessagePreview } from '../../utils/messageHelpers';

interface MessageCardProps {
  message: Message;
  index: number;
}

export default function MessageCard({ message, index }: MessageCardProps) {
  const { state, dispatch } = useFlow();
  const isSelected = state.selectedMessageId === message.id;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: message.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const isBusiness = message.sender === 'business';

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-start gap-1.5 p-2 rounded-lg border cursor-pointer transition-all group
        ${isSelected
          ? 'border-primary-400 bg-primary-50'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm bg-white'}`}
      onClick={() => dispatch({ type: 'SELECT_MESSAGE', id: message.id })}
    >
      <div
        {...attributes}
        {...listeners}
        className="mt-1.5 cursor-grab text-gray-300 hover:text-gray-500 shrink-0"
      >
        <GripVertical size={14} />
      </div>

      <div
        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5
          ${isBusiness ? 'bg-primary-50 text-primary-600' : 'bg-gray-100 text-gray-500'}`}
      >
        {isBusiness ? <Building2 size={12} /> : <User size={12} />}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-builder-xs font-semibold uppercase tracking-wider text-gray-400">
            {index + 1}.
          </span>
          <span className={`text-builder-xs font-medium uppercase tracking-wider ${isBusiness ? 'text-primary-600' : 'text-gray-500'}`}>
            {isBusiness ? 'Business' : 'User'}
          </span>
          {message.type !== 'text' && (
            <span className="text-builder-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-medium uppercase">
              {message.type}
            </span>
          )}
        </div>
        <p className="text-builder-sm text-gray-700 mt-0.5 truncate">{getMessagePreview(message)}</p>
        {message.buttons && message.buttons.length > 0 && (
          <div className="flex gap-1 mt-1 flex-wrap">
            {message.buttons.map((btn) => (
              <span key={btn.id} className="text-builder-xs bg-blue-50 text-wa-link px-1.5 py-0.5 rounded">
                {btn.label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-0.5 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150 shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch({ type: 'DUPLICATE_MESSAGE', id: message.id });
          }}
          className="text-gray-300 hover:text-primary-500 p-0.5"
          title="Duplicate"
        >
          <Copy size={13} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch({ type: 'DELETE_MESSAGE', id: message.id });
          }}
          className="text-gray-300 hover:text-red-500 p-0.5"
          title="Delete"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
