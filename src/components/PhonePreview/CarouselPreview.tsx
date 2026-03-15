import { useState, useRef, useEffect } from 'react';
import { ExternalLink, Phone as PhoneIcon, Image as ImageIcon, Play } from 'lucide-react';
import type { CarouselCard } from '../../types';

interface CarouselPreviewProps {
  cards: CarouselCard[];
}

export default function CarouselPreview({ cards }: CarouselPreviewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const scrollLeft = el.scrollLeft;
      const cardWidth = 220 + 8; // card width + gap
      const idx = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.min(idx, cards.length - 1));
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [cards.length]);

  if (!cards.length) return null;

  return (
    <div className="mt-1 max-w-[78%]">
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto pb-2"
        style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className="shrink-0 bg-white rounded-lg shadow-sm overflow-hidden"
            style={{ width: 220, scrollSnapAlign: 'start' }}
          >
            {/* Media */}
            <div className="w-full h-[120px] bg-gray-100 relative">
              {card.mediaUrl ? (
                card.mediaType === 'video' ? (
                  <video src={card.mediaUrl} className="w-full h-full object-cover" />
                ) : (
                  <img src={card.mediaUrl} alt="" className="w-full h-full object-cover" />
                )
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon size={32} className="text-gray-300" />
                </div>
              )}
              {card.mediaType === 'video' && card.mediaUrl && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center">
                    <Play size={16} className="text-white fill-white ml-0.5" />
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-2.5">
              {card.title && (
                <div className="text-[13px] font-semibold text-wa-text leading-tight mb-0.5">
                  {card.title}
                </div>
              )}
              {card.body && (
                <div className="text-[12px] text-wa-text-secondary leading-snug mb-1">
                  {card.body}
                </div>
              )}
              {card.price && (
                <div className="text-[13px] font-semibold text-wa-text mb-1">
                  ${card.price}
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            {card.buttons.length > 0 && (
              <div className="border-t border-gray-100">
                {card.buttons.map((btn) => (
                  <button
                    key={btn.id}
                    className="w-full px-3 py-2 text-wa-link text-[13px] font-medium flex items-center justify-center gap-1.5 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                  >
                    {btn.type === 'cta_url' && <ExternalLink size={12} />}
                    {btn.type === 'cta_phone' && <PhoneIcon size={12} />}
                    {btn.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      {cards.length > 1 && (
        <div className="flex justify-center gap-1 mt-1">
          {cards.map((card, idx) => (
            <div
              key={card.id}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                idx === activeIndex ? 'bg-wa-green' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
