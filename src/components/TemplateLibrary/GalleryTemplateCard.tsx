import { motion } from 'framer-motion';
import { MessageSquare, ArrowRight } from 'lucide-react';
import type { FlowTemplate } from '../../types';
import { industryIcons, industryLabels, categoryColors } from '../../data/industryMeta';

interface GalleryTemplateCardProps {
  template: FlowTemplate;
  onApply: () => void;
}

const categoryAccents: Record<string, string> = {
  marketing: 'from-purple-400 to-purple-600',
  utility: 'from-blue-400 to-blue-600',
  authentication: 'from-amber-400 to-amber-600',
};

export default function GalleryTemplateCard({ template, onApply }: GalleryTemplateCardProps) {
  const Icon = industryIcons[template.industry] || MessageSquare;

  const messageTypes = [...new Set(template.messages.filter((m) => m.sender === 'business').map((m) => m.type))];

  const accent = categoryAccents[template.category] || 'from-gray-400 to-gray-600';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="gradient-border rounded-2xl flex flex-col bg-white"
    >
      {/* Category accent bar */}
      <div className={`h-1 bg-gradient-to-r ${accent} rounded-t-2xl`} />

      <div className="p-5 flex-1">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center shrink-0 group-hover:shadow-glow-sm transition-shadow">
            <Icon size={20} className="text-primary-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <h3 className="text-base font-semibold text-gray-900 truncate">{template.name}</h3>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium shrink-0 ${categoryColors[template.category]}`}>
                {template.category}
              </span>
            </div>
            <p className="text-sm text-gray-400">{industryLabels[template.industry]}</p>
          </div>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{template.description}</p>

        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>{template.businessProfile.name}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span>{template.messages.length} messages</span>
        </div>

        {messageTypes.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {messageTypes.map((type) => (
              <span key={type} className="text-[10px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 font-medium">
                {type}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="px-5 pb-5">
        <button
          onClick={onApply}
          className="group/btn w-full py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium rounded-xl hover:shadow-glow-sm transition-all flex items-center justify-center gap-1.5"
        >
          Use Template
          <ArrowRight size={16} className="opacity-0 -translate-x-2 transition-all group-hover/btn:opacity-100 group-hover/btn:translate-x-0" />
        </button>
      </div>
    </motion.div>
  );
}
