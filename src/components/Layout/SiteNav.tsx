import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquareMore } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/templates', label: 'Templates' },
  { path: '/roi-calculator', label: 'ROI Calculator' },
];

export default function SiteNav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`backdrop-blur-md sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-sm border-gray-200/80'
          : 'bg-white/60 border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 via-primary-500 to-primary-700 flex items-center justify-center shadow-glow-sm hover:shadow-glow-md transition-shadow">
            <MessageSquareMore size={18} className="text-white" />
          </div>
          <span className="font-bold text-gray-900 text-sm hidden sm:block">
            WhatsApp Flow <span className="text-gradient-brand">Simulator</span>
          </span>
        </Link>

        <div className="flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="relative text-sm font-medium transition-colors py-1 px-2"
            >
              <span className={pathname === link.path ? 'text-primary-600' : 'text-gray-500 hover:text-gray-900'}>
                {link.label}
              </span>
              {pathname === link.path && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-0 bg-primary-50 rounded-lg -z-10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          ))}
          <Link
            to="/builder"
            className="px-4 py-1.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-medium rounded-lg hover:shadow-glow-md transition-all"
          >
            Open Builder
          </Link>
        </div>
      </div>
    </nav>
  );
}
