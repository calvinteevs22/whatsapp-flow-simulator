import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutTemplate, Eye, Sliders, ArrowRight, Sparkles, Calculator } from 'lucide-react';
import SiteNav from '../components/Layout/SiteNav';
import HeroPhonePreview from '../components/Landing/HeroPhonePreview';
import PageTransition from '../components/Layout/PageTransition';
import AIFlowModal from '../components/AIFlowBuilder/AIFlowModal';
import { templates } from '../data/templates';
import { allIndustries, industryIcons, industryLabels, industryTemplateCount } from '../data/industryMeta';
import type { Industry } from '../types';

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const uniqueIndustries = allIndustries.filter((ind) => industryTemplateCount(ind) > 0);
const uniqueCategories = [...new Set(templates.map((t) => t.category))];

const features = [
  {
    icon: LayoutTemplate,
    title: `${templates.length} Industry Templates`,
    description: 'Pre-built conversation flows for 14 industries — from e-commerce to healthcare.',
  },
  {
    icon: Eye,
    title: 'Pixel-Perfect Preview',
    description: 'See exactly how your WhatsApp messages will appear to customers on their phones.',
  },
  {
    icon: Sliders,
    title: 'Full Customization',
    description: 'Edit text, buttons, media, carousels, and lists. Export as PNG or JSON.',
  },
];

const steps = [
  { step: '1', title: 'Choose a Template', description: 'Pick from industry-specific flows or start from scratch.' },
  { step: '2', title: 'Customize Your Flow', description: 'Edit messages, add buttons, media, and interactive elements.' },
  { step: '3', title: 'Preview & Share', description: 'See the realistic preview, export as PNG or JSON for stakeholders.' },
];

const industryTints: Record<Industry, { bg: string; border: string; iconBg: string }> = {
  ecommerce: { bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100/50', border: 'border-emerald-200', iconBg: 'bg-emerald-100' },
  travel: { bg: 'bg-gradient-to-br from-sky-50 to-sky-100/50', border: 'border-sky-200', iconBg: 'bg-sky-100' },
  finance: { bg: 'bg-gradient-to-br from-indigo-50 to-indigo-100/50', border: 'border-indigo-200', iconBg: 'bg-indigo-100' },
  healthcare: { bg: 'bg-gradient-to-br from-rose-50 to-rose-100/50', border: 'border-rose-200', iconBg: 'bg-rose-100' },
  food: { bg: 'bg-gradient-to-br from-orange-50 to-orange-100/50', border: 'border-orange-200', iconBg: 'bg-orange-100' },
  automotive: { bg: 'bg-gradient-to-br from-slate-50 to-slate-100/50', border: 'border-slate-200', iconBg: 'bg-slate-100' },
  realestate: { bg: 'bg-gradient-to-br from-amber-50 to-amber-100/50', border: 'border-amber-200', iconBg: 'bg-amber-100' },
  education: { bg: 'bg-gradient-to-br from-violet-50 to-violet-100/50', border: 'border-violet-200', iconBg: 'bg-violet-100' },
  telecom: { bg: 'bg-gradient-to-br from-cyan-50 to-cyan-100/50', border: 'border-cyan-200', iconBg: 'bg-cyan-100' },
  insurance: { bg: 'bg-gradient-to-br from-teal-50 to-teal-100/50', border: 'border-teal-200', iconBg: 'bg-teal-100' },
  government: { bg: 'bg-gradient-to-br from-stone-50 to-stone-100/50', border: 'border-stone-200', iconBg: 'bg-stone-100' },
  lending: { bg: 'bg-gradient-to-br from-lime-50 to-lime-100/50', border: 'border-lime-200', iconBg: 'bg-lime-100' },
  media: { bg: 'bg-gradient-to-br from-fuchsia-50 to-fuchsia-100/50', border: 'border-fuchsia-200', iconBg: 'bg-fuchsia-100' },
  logistics: { bg: 'bg-gradient-to-br from-yellow-50 to-yellow-100/50', border: 'border-yellow-200', iconBg: 'bg-yellow-100' },
};

export default function HomePage() {
  const navigate = useNavigate();
  const [showAIModal, setShowAIModal] = useState(false);

  return (
    <PageTransition>
      <div className="min-h-screen bg-white">
        <SiteNav />

        {/* ========== Hero Section — Dark ========== */}
        <section className="relative overflow-hidden bg-gray-950">
          {/* Animated mesh gradient */}
          <div
            className="absolute inset-0 opacity-50 animate-mesh-drift"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 80% 60% at 0% 0%, rgba(18,140,126,0.25), transparent),' +
                'radial-gradient(ellipse 60% 80% at 100% 0%, rgba(37,211,102,0.15), transparent),' +
                'radial-gradient(ellipse 70% 50% at 50% 100%, rgba(7,94,84,0.2), transparent)',
            }}
          />
          {/* Dot pattern overlay */}
          <div className="absolute inset-0 bg-dot-pattern opacity-40" />
          {/* Floating orbs */}
          <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-orb-float" />
          <div className="absolute bottom-20 right-[15%] w-64 h-64 bg-wa-green/15 rounded-full blur-3xl animate-orb-float-reverse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-700/10 rounded-full blur-3xl animate-orb-float" style={{ animationDelay: '3s' }} />

          <div className="relative max-w-6xl mx-auto px-6 py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="text-center lg:text-left"
              >
                <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-500/10 text-primary-300 border border-primary-500/20 text-sm font-medium mb-6">
                    <Sparkles size={14} />
                    Free tool · No sign up required
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="text-display text-white mb-4"
                >
                  Visualize Your WhatsApp Business Messaging{' '}
                  <span className="text-gradient-brand">Before You Invest</span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="text-body-lg text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0"
                >
                  Build, preview, and share realistic WhatsApp conversation flows.
                  Help your team evaluate messaging ROI with pixel-perfect prototypes.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col gap-3 items-center lg:items-start"
                >
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => setShowAIModal(true)}
                      className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-wa-green text-white font-semibold rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-glow-lg hover:scale-[1.02] transition-all"
                    >
                      <Sparkles size={18} />
                      Describe Your Flow
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                    <Link
                      to="/templates"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-700 text-gray-300 font-semibold rounded-xl hover:border-primary-500/50 hover:text-white transition-all"
                    >
                      Browse Templates
                    </Link>
                    <Link
                      to="/roi-calculator"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-700 text-gray-300 font-semibold rounded-xl hover:border-[#25D366]/50 hover:text-white transition-all"
                    >
                      <Calculator size={18} />
                      Calculate Your ROI
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                  <p className="text-xs text-gray-500">
                    AI builds it in seconds
                    <span className="mx-1.5 text-gray-700">&middot;</span>
                    <button
                      onClick={() => navigate('/builder')}
                      className="text-gray-500 hover:text-gray-300 underline transition-colors"
                    >
                      or start blank
                    </button>
                  </p>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  transition={{ duration: 0.5 }}
                  className="mt-8 flex gap-8 justify-center lg:justify-start"
                >
                  <div>
                    <div className="text-2xl font-bold text-white">{templates.length}</div>
                    <div className="text-sm text-gray-500">Templates</div>
                  </div>
                  <div className="w-px bg-gray-800" />
                  <div>
                    <div className="text-2xl font-bold text-white">{uniqueIndustries.length}</div>
                    <div className="text-sm text-gray-500">Industries</div>
                  </div>
                  <div className="w-px bg-gray-800" />
                  <div>
                    <div className="text-2xl font-bold text-white">{uniqueCategories.length}</div>
                    <div className="text-sm text-gray-500">Categories</div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.3 }}
                className="hidden lg:flex justify-center"
              >
                <div className="relative">
                  {/* Gradient blur blob behind phone */}
                  <div className="absolute -inset-12 bg-gradient-to-br from-primary-500/20 via-wa-green/10 to-primary-700/15 rounded-[3rem] blur-2xl -z-10" />
                  <div className="phone-screen-glow rounded-[2.5rem]">
                    <HeroPhonePreview />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ========== Features Section — Glass Cards ========== */}
        <section className="bg-surface-50 py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-display-sm text-gray-900 mb-3">
                Everything You Need to Evaluate WhatsApp Messaging
              </h2>
              <p className="text-body-lg text-gray-500 max-w-2xl mx-auto">
                From template selection to pixel-perfect previews — all the tools to make an informed decision.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass-card-light rounded-2xl gradient-border p-6 hover:shadow-card-hover transition-shadow"
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center mb-4"
                  >
                    <feature.icon size={24} className="text-primary-500" />
                  </motion.div>
                  <h3 className="text-subheading text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-body text-gray-500">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== Industry Showcase — Tinted Tiles ========== */}
        <section className="py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-display-sm text-gray-900 mb-3">Templates for Every Industry</h2>
              <p className="text-body-lg text-gray-500">
                Pre-built flows designed by messaging experts for your industry.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {uniqueIndustries.map((industry, i) => {
                const Icon = industryIcons[industry];
                const count = industryTemplateCount(industry);
                const tint = industryTints[industry];
                return (
                  <motion.div
                    key={industry}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <Link
                      to={`/templates?industry=${industry}`}
                      className={`flex items-center gap-3 p-4 ${tint.bg} border ${tint.border} rounded-xl hover:shadow-md transition-all group`}
                    >
                      <div className={`w-10 h-10 rounded-lg ${tint.iconBg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-110`}>
                        <Icon size={20} className="text-primary-500" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-800 truncate">
                          {industryLabels[industry]}
                        </div>
                        <div className="text-xs text-gray-400">
                          {count} template{count !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========== How It Works — Connected Steps ========== */}
        <section className="bg-surface-50 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-display-sm text-gray-900 mb-3">How It Works</h2>
              <p className="text-body-lg text-gray-500">Three simple steps to visualize your WhatsApp messaging strategy.</p>
            </motion.div>

            <div className="relative grid md:grid-cols-3 gap-8">
              {/* Connecting line between step circles */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeInOut' }}
                className="hidden md:block absolute top-6 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-primary-300 via-primary-400 to-primary-300 origin-left"
              />

              {steps.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="text-center relative"
                >
                  <div className="relative mx-auto mb-4 w-12 h-12">
                    {/* Blurred glow behind circle */}
                    <div className="absolute inset-0 bg-primary-400/30 rounded-full blur-lg" />
                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white text-xl font-bold flex items-center justify-center ring-4 ring-primary-100 shadow-lg shadow-primary-500/20">
                      {s.step}
                    </div>
                  </div>
                  <h3 className="text-subheading text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-body text-gray-500">{s.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== CTA Footer — Rich Gradient ========== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#033D37] via-[#075E54] to-[#054D45] py-16 lg:py-20">
          {/* CTA radial glow */}
          <div className="absolute inset-0 cta-radial-overlay" />
          {/* Dot pattern texture */}
          <div className="absolute inset-0 bg-dot-pattern opacity-30" />
          {/* Ambient orbs */}
          <div className="absolute top-0 left-[20%] w-64 h-64 bg-wa-green/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-[20%] w-56 h-56 bg-primary-400/10 rounded-full blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative max-w-3xl mx-auto px-6 text-center"
          >
            <h2 className="text-display-sm text-white mb-4">
              Ready to See WhatsApp Messaging in Action?
            </h2>
            <p className="text-body-lg text-primary-100 mb-8">
              Browse our template gallery or build your own flow from scratch — no sign-up required.
            </p>
            <button
              onClick={() => setShowAIModal(true)}
              className="group inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary-600 font-bold rounded-xl hover:bg-primary-50 hover:scale-[1.02] hover:shadow-2xl transition-all shadow-lg"
            >
              Build Your Flow
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        </section>
      </div>

      {showAIModal && <AIFlowModal onClose={() => setShowAIModal(false)} />}
    </PageTransition>
  );
}
