import { MessageSquare, ShoppingBag, Plane, DollarSign, Heart, UtensilsCrossed, Car, Home, GraduationCap, Radio, Shield, Landmark, Banknote, Tv, Truck } from 'lucide-react';
import type { FlowTemplate } from '../../types';

interface TemplateCardProps {
  template: FlowTemplate;
  onApply: () => void;
}

const categoryColors = {
  marketing: 'bg-purple-100 text-purple-700',
  utility: 'bg-blue-100 text-blue-700',
  authentication: 'bg-amber-100 text-amber-700',
};

const industryIcons: Record<string, typeof MessageSquare> = {
  ecommerce: ShoppingBag,
  travel: Plane,
  finance: DollarSign,
  healthcare: Heart,
  food: UtensilsCrossed,
  automotive: Car,
  realestate: Home,
  education: GraduationCap,
  telecom: Radio,
  insurance: Shield,
  government: Landmark,
  lending: Banknote,
  media: Tv,
  logistics: Truck,
};

export default function TemplateCard({ template, onApply }: TemplateCardProps) {
  const Icon = industryIcons[template.industry] || MessageSquare;

  return (
    <div className="border border-gray-200 rounded-lg p-3 hover:border-wa-teal hover:shadow-sm transition-all group">
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-wa-green/10 flex items-center justify-center shrink-0">
          <Icon size={16} className="text-wa-header" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <h4 className="text-sm font-semibold text-gray-800 truncate">{template.name}</h4>
            <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium shrink-0 ${categoryColors[template.category]}`}>
              {template.category}
            </span>
          </div>
          <p className="text-xs text-gray-500 line-clamp-2">{template.description}</p>
          <div className="mt-1.5 bg-gray-50 rounded px-2 py-1.5 text-[11px] text-gray-600 line-clamp-2">
            {template.messages[0]?.content.substring(0, 120)}
            {(template.messages[0]?.content.length || 0) > 120 ? '...' : ''}
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-[10px] text-gray-400">
              {template.messages.length} messages &middot; {template.businessProfile.name}
            </span>
            <button
              onClick={onApply}
              className="text-xs text-wa-link hover:text-wa-header font-medium transition-colors"
            >
              Use Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
