import { Plus } from 'lucide-react';
import type { Message, CarouselCard } from '../../types';
import { createCarouselCard } from '../../types';
import { useFlow } from '../../context/FlowContext';
import CarouselCardEditor from './CarouselCardEditor';

interface CarouselEditorProps {
  message: Message;
}

export default function CarouselEditor({ message }: CarouselEditorProps) {
  const { dispatch } = useFlow();
  const cards = message.carouselCards || [];

  const updateCards = (newCards: CarouselCard[]) => {
    dispatch({ type: 'UPDATE_MESSAGE', id: message.id, updates: { carouselCards: newCards } });
  };

  const addCard = () => {
    if (cards.length >= 10) return;
    updateCards([...cards, createCarouselCard()]);
  };

  const updateCard = (idx: number, updated: CarouselCard) => {
    updateCards(cards.map((c, i) => (i === idx ? updated : c)));
  };

  const deleteCard = (idx: number) => {
    if (cards.length <= 2) return;
    updateCards(cards.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-builder-xs font-semibold text-builder-label uppercase tracking-wider">
          Carousel Cards ({cards.length}/10)
        </label>
        {cards.length < 10 && (
          <button
            onClick={addCard}
            className="text-primary-500 hover:text-primary-700 text-builder-sm flex items-center gap-0.5"
          >
            <Plus size={12} /> Add Card
          </button>
        )}
      </div>

      {cards.length < 2 && (
        <p className="text-builder-xs text-amber-500 mb-2">Minimum 2 cards required.</p>
      )}

      <div className="space-y-3">
        {cards.map((card, idx) => (
          <CarouselCardEditor
            key={card.id}
            card={card}
            index={idx}
            canDelete={cards.length > 2}
            onChange={(updated) => updateCard(idx, updated)}
            onDelete={() => deleteCard(idx)}
          />
        ))}
      </div>
    </div>
  );
}
