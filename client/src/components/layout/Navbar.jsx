import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CreateForgeLogo } from '../brand/CreateForgeLogo';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Menu, X, LayoutDashboard, ArrowRight } from 'lucide-react';

export const Navbar = () => {
  const { isAuthenticated } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      if (location.pathname === '/') {
        const howEl = document.getElementById('how-it-works');
        const toolsEl = document.getElementById('tools');
        const scrollPos = window.scrollY + 180;
        if (howEl && scrollPos >= howEl.offsetTop) {
          setActiveHash('#how-it-works');
        } else if (toolsEl && scrollPos >= toolsEl.offsetTop) {
          setActiveHash('#tools');
        } else {
          setActiveHash('');
        }
      } else {
        setActiveHash('');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleAnchorClick = (e, sectionId) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const navItems = [
    { label: t('navTools'), href: '/#tools', id: 'tools' },
    { label: t('navHowItWorks'), href: '/#how-it-works', id: 'how-it-works' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-[#11152B]/80 backdrop-blur-xl border-b border-[#6D5AE6]/15 dark:border-[#A78BFA]/20 shadow-[0_8px_32px_-12px_rgba(49,46,129,0.16)]'
          : 'bg-[#F5F3FF]/55 dark:bg-[#11152B]/45 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center shrink-0 hover:opacity-90 transition-opacity"
        >
          <CreateForgeLogo markSize={30} />
        </Link>

        {/* Center Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/60 dark:bg-[#171D3B]/60 backdrop-blur-md border border-[#6D5AE6]/12 dark:border-[#A78BFA]/18"
        >
          {navItems.map((item) => {
            const isActive = activeHash === `#${item.id}`;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? 'text-[#312E81] dark:text-white'
                    : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cfNavActivePill"
                    className="absolute inset-0 rounded-full bg-[#EDE9FE] dark:bg-[#6D5AE6]/35 border border-[#6D5AE6]/20 dark:border-[#A78BFA]/30 -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls & Auth Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {/* Language Switcher */}
          <div className="flex items-center bg-white/75 dark:bg-[#171D3B]/80 p-0.5 rounded-full border border-[#6D5AE6]/15 dark:border-[#A78BFA]/20 text-xs select-none">
            <button
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                language === 'en'
                  ? 'bg-gradient-to-r from-[#6D5AE6] to-[#312E81] text-white shadow-sm'
                  : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
                language === 'hi'
                  ? 'bg-gradient-to-r from-[#6D5AE6] to-[#312E81] text-white shadow-sm'
                  : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white'
              }`}
            >
              हिंदी
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full text-[#433D6B] hover:text-[#312E81] dark:text-[#C4B5FD] dark:hover:text-white bg-white/70 dark:bg-[#171D3B]/75 border border-[#6D5AE6]/15 dark:border-[#A78BFA]/20 hover:border-[#6D5AE6]/35 transition-all"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {/* Auth Action */}
          {isAuthenticated ? (
            <Button
              size="sm"
              icon={LayoutDashboard}
              iconPosition="left"
              onClick={() => navigate('/dashboard')}
            >
              {t('navWorkspace')}
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="text-xs font-semibold text-[#312E81] dark:text-[#E0E7FF] hover:text-[#6D5AE6] dark:hover:text-[#67E8F9] px-3 py-2 rounded-xl hover:bg-[#EDE9FE]/60 dark:hover:bg-[#1C2244]/80 transition-colors"
              >
                {t('navSignIn')}
              </Link>
              <Button
                size="sm"
                icon={ArrowRight}
                onClick={() => navigate('/register')}
              >
                {t('navGetStarted')}
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full text-[#433D6B] dark:text-[#C4B5FD] bg-white/70 dark:bg-[#171D3B]/75 border border-[#6D5AE6]/15 dark:border-[#A78BFA]/20"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="p-2 rounded-full text-[#312E81] dark:text-[#F5F3FF] bg-white/70 dark:bg-[#171D3B]/75 border border-[#6D5AE6]/15 dark:border-[#A78BFA]/20"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-b border-[#6D5AE6]/15 dark:border-[#A78BFA]/20 bg-white/95 dark:bg-[#11152B]/95 backdrop-blur-xl"
          >
            <div className="px-4 py-5 space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-[#6D5AE6]/10 dark:border-[#A78BFA]/15">
                <span className="text-xs font-semibold text-[#76709C] dark:text-[#C7C4E2]">
                  {t('languageLabel')}
                </span>
                <div className="flex items-center gap-1 p-0.5 rounded-full bg-[#F5F3FF] dark:bg-[#171D3B] border border-[#6D5AE6]/15 dark:border-[#A78BFA]/20">
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      language === 'en'
                        ? 'bg-gradient-to-r from-[#6D5AE6] to-[#312E81] text-white'
                        : 'text-[#433D6B] dark:text-[#C7C4E2]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage('hi')}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      language === 'hi'
                        ? 'bg-gradient-to-r from-[#6D5AE6] to-[#312E81] text-white'
                        : 'text-[#433D6B] dark:text-[#C7C4E2]'
                    }`}
                  >
                    हिंदी
                  </button>
                </div>
              </div>

              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#11152B] dark:text-[#F5F3FF] hover:bg-[#F5F3FF] dark:hover:bg-[#1C2244] transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-3 border-t border-[#6D5AE6]/10 dark:border-[#A78BFA]/15">
                {isAuthenticated ? (
                  <Button
                    className="w-full"
                    icon={LayoutDashboard}
                    iconPosition="left"
                    onClick={() => {
                      setMobileOpen(false);
                      navigate('/dashboard');
                    }}
                  >
                    {t('navWorkspace')}
                  </Button>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        setMobileOpen(false);
                        navigate('/login');
                      }}
                    >
                      {t('navSignIn')}
                    </Button>
                    <Button
                      className="w-full"
                      onClick={() => {
                        setMobileOpen(false);
                        navigate('/register');
                      }}
                    >
                      {t('navGetStarted')}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
