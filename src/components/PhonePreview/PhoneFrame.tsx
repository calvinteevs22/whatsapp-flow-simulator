import type { ReactNode } from 'react';

interface PhoneFrameProps {
  children: ReactNode;
  id?: string;
}

export default function PhoneFrame({ children, id }: PhoneFrameProps) {
  return (
    <div className="flex items-center justify-center h-full p-4">
      <div
        id={id}
        className="relative bg-black rounded-[3rem] p-3 shadow-2xl"
        style={{ width: 375, height: 740 }}
      >
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-black rounded-b-2xl z-20" />

        {/* Screen */}
        <div className="w-full h-full rounded-[2.2rem] overflow-hidden bg-wa-chat-bg flex flex-col">
          {children}
        </div>
      </div>
    </div>
  );
}
