import { useState, useRef, useEffect, type ReactNode } from 'react';

interface PhoneFrameProps {
  children: ReactNode;
  id?: string;
}

const PHONE_W = 375;
const PHONE_H = 740;

export default function PhoneFrame({ children, id }: PhoneFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      const padding = 32; // 16px each side
      const availW = width - padding;
      const availH = height - padding;
      const s = Math.min(availW / PHONE_W, availH / PHONE_H, 1);
      setScale(Math.max(s, 0.3));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div ref={containerRef} className="flex items-center justify-center h-full p-4">
      <div
        id={id}
        className="relative bg-black rounded-[3rem] p-3 shadow-2xl"
        style={{
          width: PHONE_W,
          height: PHONE_H,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Status bar */}
        <div className="absolute top-3 left-6 right-6 flex items-center justify-between z-30 px-2 py-1">
          <span className="text-white text-[12px] font-semibold">{timeStr}</span>
          <div className="flex items-center gap-1">
            {/* Signal bars */}
            <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
              <rect x="0" y="8" width="3" height="4" rx="0.5" />
              <rect x="4" y="5" width="3" height="7" rx="0.5" />
              <rect x="8" y="2" width="3" height="10" rx="0.5" />
              <rect x="12" y="0" width="3" height="12" rx="0.5" opacity="0.4" />
            </svg>
            {/* Battery */}
            <svg width="22" height="12" viewBox="0 0 22 12" fill="white">
              <rect x="0" y="1" width="18" height="10" rx="2" stroke="white" strokeWidth="1" fill="none" />
              <rect x="2" y="3" width="12" height="6" rx="1" fill="white" />
              <rect x="19" y="4" width="2" height="4" rx="0.5" fill="white" opacity="0.5" />
            </svg>
          </div>
        </div>

        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-black rounded-b-2xl z-20" />

        {/* Screen */}
        <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden bg-wa-chat-bg flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
}
