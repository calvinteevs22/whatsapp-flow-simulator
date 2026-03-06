import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useFlow } from '../../context/FlowContext';
import MessageCard from './MessageCard';

export default function MessageList() {
  const { state, dispatch } = useFlow();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = state.messages.findIndex((m) => m.id === active.id);
      const newIndex = state.messages.findIndex((m) => m.id === over.id);
      dispatch({
        type: 'REORDER_MESSAGES',
        messages: arrayMove(state.messages, oldIndex, newIndex),
      });
    }
  }

  if (state.messages.length === 0) {
    return (
      <div className="px-4 py-8 text-center">
        <p className="text-sm text-gray-400">No messages yet.</p>
        <p className="text-xs text-gray-400 mt-1">Add a message or use a template to get started.</p>
      </div>
    );
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={state.messages.map((m) => m.id)} strategy={verticalListSortingStrategy}>
        <div className="px-2 pb-2 space-y-1">
          {state.messages.map((msg, idx) => (
            <MessageCard key={msg.id} message={msg} index={idx} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
