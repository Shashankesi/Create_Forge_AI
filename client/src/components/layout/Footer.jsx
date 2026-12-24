import React from 'react';
import { Link } from 'react-router-dom';
import { CreateForgeMark } from '../brand/CreateForgeMark';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, ArrowUpRight, Mail } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const toolLinks = [
    { label: t('toolArticle'), to: '/article' },
    { label: t('toolTitles'), to: '/titles' },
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
    <footer className="relative overflow-hidden bg-[#11152B] text-[#C7C4E2] border-t border-[#C4B5FD]/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_18%_0%,rgba(105,85,232,0.28),transparent_65%),radial-gradient(ellipse_50%_45%_at_85%_100%,rgba(103,232,249,0.16),transparent_65%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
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
                <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#C4B5FD] mt-1">
                  {t('brandTagline')}
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#DCE5FF]/80 max-w-sm leading-relaxed">
              {t('brandDescription')}
            </p>
            <a
              href="https://github.com/Shashankesi/Create_Forge_AI"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4B5FD] hover:text-[#67E8F9] transition-colors"
            >
              <span>{t('navGithub')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em]">
              {t('navTools')}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {toolLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#DCE5FF]/80 hover:text-[#67E8F9] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em]">
              {t('navNavigation')}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="text-[#DCE5FF]/80 hover:text-[#67E8F9] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-[#DCE5FF]/80 hover:text-[#67E8F9] transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-[0.16em]">
              {t('navPreferences')}
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              <LanguageSwitcher variant="dark" idPrefix="footer" />
              <button
                onClick={toggleTheme}
                aria-label={t('toggleTheme')}
                className="p-2 rounded-full border border-white/15 text-[#C4B5FD] hover:text-white hover:border-[#C4B5FD]/60 hover:bg-[#6955E8]/25 transition-all"
              >
                {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#8B8FB8]">
              <Mail className="w-3.5 h-3.5 text-[#C4B5FD]" />
              <a
                href="https://createforgeai.tech"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#F4F1FF] transition-colors"
              >
                createforgeai.tech
              </a>
            </div>
          </div>
        </div>

        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8B8FB8]">
          <p>© {new Date().getFullYear()} CreateForge AI. {t('footerRights')}</p>
          <p className="text-[#C4B5FD]/80">{t('footerCrafted')}</p>
        </div>
      </div>
    </footer>
  );
};
