import { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown } from 'lucide-react';
import SiteNav from '../components/Layout/SiteNav';
import PageTransition from '../components/Layout/PageTransition';
import GalleryTemplateCard from '../components/TemplateLibrary/GalleryTemplateCard';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { useFlow } from '../context/FlowContext';
import { filterTemplates, templates } from '../data/templates';
import { allIndustries, industryLabels, industryIcons } from '../data/industryMeta';
import type { FlowTemplate, TemplateCategory, Industry } from '../types';

const categories: { value: TemplateCategory | ''; label: string }[] = [
  { value: '', label: 'All' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'utility', label: 'Utility' },
  { value: 'authentication', label: 'Authentication' },
];

function IndustryDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selectedLabel = value ? industryLabels[value as Industry] : 'All Industries';

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 hover:border-gray-300 transition-colors"
      >
        {value && (() => {
          const Icon = industryIcons[value as Industry];
          return Icon ? <Icon size={14} className="text-gray-500" /> : null;
        })()}
        <span>{selectedLabel}</span>
        <ChevronDown
          size={14}
          className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-1 right-0 w-56 bg-white border border-gray-200 rounded-xl shadow-lg z-50 py-1 max-h-72 overflow-y-auto"
          >
            <button
              onClick={() => { onChange(''); setOpen(false); }}
              className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                !value ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              All Industries
            </button>
            {allIndustries.map((ind) => {
              const Icon = industryIcons[ind];
              return (
                <button
                  key={ind}
                  onClick={() => { onChange(ind); setOpen(false); }}
                  className={`w-full text-left px-3 py-2 text-sm flex items-center gap-2 transition-colors ${
                    value === ind ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={14} className="text-gray-400 shrink-0" />
                  {industryLabels[ind]}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TemplateGalleryPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, dispatch } = useFlow();

  const [search, setSearch] = useState('');
  const [pendingTemplate, setPendingTemplate] = useState<FlowTemplate | null>(null);

  const category = (searchParams.get('category') || '') as TemplateCategory | '';
  const industry = (searchParams.get('industry') || '') as Industry | '';

  const setFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setSearchParams(params);
  };

  const filtered = useMemo(
    () => filterTemplates(category || undefined, industry || undefined, search || undefined),
    [category, industry, search]
  );

  const applyTemplate = (template: FlowTemplate) => {
    dispatch({ type: 'SET_MESSAGES', messages: template.messages });
    dispatch({ type: 'SET_BUSINESS_PROFILE', profile: template.businessProfile });
    navigate('/builder');
  };

  const handleUseTemplate = (template: FlowTemplate) => {
    if (state.messages.length > 0) {
      setPendingTemplate(template);
    } else {
      applyTemplate(template);
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-surface-50">
        <SiteNav />

        {/* Dark gradient page header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
          {/* Mesh gradient overlay */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 50% 80% at 20% 40%, rgba(18,140,126,0.2), transparent),' +
                'radial-gradient(ellipse 50% 80% at 80% 60%, rgba(37,211,102,0.1), transparent)',
            }}
          />
          <div className="absolute inset-0 bg-dot-pattern opacity-20" />
          <div className="relative max-w-6xl mx-auto px-6 py-10">
            <h1 className="text-display-sm text-white mb-2">Template Gallery</h1>
            <p className="text-body-lg text-gray-400">
              Browse {templates.length} pre-built WhatsApp conversation flows across {allIndustries.filter((ind) => filterTemplates(undefined, ind).length > 0).length} industries.
            </p>
          </div>
        </div>

        {/* Sticky filter bar */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-14 z-40 shadow-sm">
          <div className="max-w-6xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400"
              />
            </div>

            {/* Category pills with animated active indicator */}
            <div className="flex gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setFilter('category', cat.value)}
                  className={`relative px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                    category === cat.value
                      ? 'text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {category === cat.value && (
                    <motion.span
                      layoutId="gallery-category-pill"
                      className="absolute inset-0 bg-primary-500 rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Custom industry dropdown */}
            <IndustryDropdown
              value={industry}
              onChange={(v) => setFilter('industry', v)}
            />

            {/* Result count */}
            <span className="text-sm text-gray-400 shrink-0">
              {filtered.length} of {templates.length}
            </span>
          </div>
        </div>

        {/* Template grid */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16"
              >
                <p className="text-lg text-gray-400">No templates match your filters.</p>
                <button
                  onClick={() => { setSearch(''); setSearchParams(new URLSearchParams()); }}
                  className="mt-3 text-sm text-primary-500 hover:text-primary-700 font-medium"
                >
                  Clear all filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((template, i) => (
                  <motion.div
                    key={template.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                  >
                    <GalleryTemplateCard
                      template={template}
                      onApply={() => handleUseTemplate(template)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ConfirmDialog
          open={!!pendingTemplate}
          title="Replace Current Flow?"
          message="Using this template will replace your current flow. Your existing messages will be lost."
          confirmLabel="Replace"
          onConfirm={() => {
            if (pendingTemplate) applyTemplate(pendingTemplate);
            setPendingTemplate(null);
          }}
          onCancel={() => setPendingTemplate(null)}
        />
      </div>
    </PageTransition>
  );
}
