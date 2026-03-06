import type { ReactNode } from 'react';

interface AppLayoutProps {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
  header: ReactNode;
}

export default function AppLayout({ left, center, right, header }: AppLayoutProps) {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="shrink-0">{header}</div>

      {/* Main 3-panel layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Phone Preview */}
        <div className="w-[30%] min-w-[340px] bg-gray-100 border-r border-gray-200 overflow-hidden">
          {left}
        </div>

        {/* Center: Flow Builder */}
        <div className="w-[35%] min-w-[300px] overflow-hidden">
          {center}
        </div>

        {/* Right: AI Assistant */}
        <div className="w-[35%] min-w-[300px] border-l border-gray-200 overflow-hidden">
          {right}
        </div>
      </div>
    </div>
  );
}
