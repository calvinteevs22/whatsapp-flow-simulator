import { useState, type ReactNode } from 'react';
import { Smartphone, Wrench } from 'lucide-react';

interface AppLayoutProps {
  left: ReactNode;
  center: ReactNode;
  header: ReactNode;
}

export default function AppLayout({ left, center, header }: AppLayoutProps) {
  const [mobileTab, setMobileTab] = useState<'preview' | 'builder'>('preview');

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="shrink-0">{header}</div>

      {/* Mobile tab bar — visible only on small screens */}
      <div className="md:hidden shrink-0 flex border-b border-gray-200 bg-white">
        <button
          onClick={() => setMobileTab('preview')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium transition-colors ${
            mobileTab === 'preview'
              ? 'text-primary-600 border-b-2 border-primary-500'
              : 'text-gray-500'
          }`}
        >
          <Smartphone size={16} />
          Preview
        </button>
        <button
          onClick={() => setMobileTab('builder')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium transition-colors ${
            mobileTab === 'builder'
              ? 'text-primary-600 border-b-2 border-primary-500'
              : 'text-gray-500'
          }`}
        >
          <Wrench size={16} />
          Builder
        </button>
      </div>

      {/* Desktop: side-by-side */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Phone Preview */}
        <div className={`md:w-[35%] md:min-w-[340px] bg-gray-100 border-r border-gray-200 overflow-hidden
          ${mobileTab === 'preview' ? 'flex-1 md:flex-none' : 'hidden md:block'}`}>
          {left}
        </div>

        {/* Right: Flow Builder */}
        <div className={`overflow-hidden
          ${mobileTab === 'builder' ? 'flex-1' : 'hidden md:block md:flex-1'}`}>
          {center}
        </div>
      </div>
    </div>
  );
}
