import React from 'react';
import { Link } from 'react-router-dom';
import { CreateForgeMark } from '../brand/CreateForgeMark';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, ArrowUpRight, Mail } from 'lucide-react';

export const Footer = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const toolLinks = [
    { label: t('toolArticle'), to: '/article' },
    { label: 'Blog Title Generator', to: '/titles' },
    { label: t('toolImage'), to: '/image' },
    { label: t('toolBackground'), to: '/background-remover' },
  ];

  const navLinks = [
    { label: t('navTools'), href: '/#tools' },
    { label: t('navHowItWorks'), href: '/#how-it-works' },
    { label: t('navSignIn'), to: '/login' },
    { label: t('navGetStarted'), to: '/register' },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#11152B] text-[#C7C4E2] border-t border-[#A78BFA]/20">
      {/* Decorative soft gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_18%_0%,rgba(109,90,230,0.28),transparent_65%),radial-gradient(ellipse_50%_45%_at_85%_100%,rgba(103,232,249,0.16),transparent_65%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <CreateForgeMark size={34} variant="glow" />
              <div className="flex flex-col">
                <span className="font-display text-xl font-extrabold tracking-tight text-white leading-none">
                  CreateForge{' '}
                  <span className="bg-gradient-to-r from-[#C4B5FD] via-[#F5D0FE] to-[#67E8F9] bg-clip-text text-transparent">
                    AI
                  </span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#A78BFA] mt-1">
                  Create. Refine. Transform.
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#C7C4E2]/80 max-w-sm leading-relaxed">
              {t('brandDescription')}
            </p>
            <a
              href="https://github.com/Shashankesi/Create_Forge_AI"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD] hover:text-[#67E8F9] transition-colors"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* AI Tools Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em]">
              {t('navTools')}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {toolLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#C7C4E2]/80 hover:text-[#67E8F9] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="text-[#C7C4E2]/80 hover:text-[#67E8F9] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-[#C7C4E2]/80 hover:text-[#67E8F9] transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Preferences */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em]">
              Preferences
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  language === 'en'
                    ? 'border-[#A78BFA] bg-[#6D5AE6]/40 text-white'
                    : 'border-white/15 text-[#C7C4E2] hover:border-[#A78BFA]/50 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  language === 'hi'
                    ? 'border-[#A78BFA] bg-[#6D5AE6]/40 text-white'
                    : 'border-white/15 text-[#C7C4E2] hover:border-[#A78BFA]/50 hover:text-white'
                }`}
              >
                हिंदी
              </button>
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2 rounded-full border border-white/15 text-[#C4B5FD] hover:text-white hover:border-[#A78BFA]/60 hover:bg-[#6D5AE6]/25 transition-all"
              >
                {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#8B8FB8]">
              <Mail className="w-3.5 h-3.5 text-[#A78BFA]" />
              <a
                href="https://createforgeai.tech"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#F5F3FF] transition-colors"
              >
                createforgeai.tech
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8B8FB8]">
          <p>© {new Date().getFullYear()} CreateForge AI. {t('footerRights')}</p>
          <p className="text-[#C4B5FD]/80">
            Crafted for imaginative creators everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
};
