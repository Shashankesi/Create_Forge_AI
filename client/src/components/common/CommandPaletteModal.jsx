import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  BookOpen,
  Heading,
  Image as ImageIcon,
  Share2,
  Globe,
  Layers,
  Folder,
  History,
  Heart,
  Palette,
  Languages,
  Sun,
  Moon,
  ArrowRight,
  Sparkles,
  LayoutDashboard,
} from 'lucide-react';
import { searchService } from '../../services/searchService';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

export const CommandPaletteModal = ({ isOpen, onClose }) => {
  const { language, setLanguage, t } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const quickActions = useMemo(
    () => [
      { id: 'dash', title: t('navDashboard'), category: t('menuWorkspace'), icon: LayoutDashboard, action: () => navigate('/dashboard') },
      { id: 'article', title: t('toolArticle'), category: t('menuCreate'), icon: BookOpen, action: () => navigate('/article') },
      { id: 'titles', title: t('toolTitles'), category: t('menuCreate'), icon: Heading, action: () => navigate('/titles') },
      { id: 'image', title: t('toolImage'), category: t('menuCreate'), icon: ImageIcon, action: () => navigate('/image') },
      { id: 'social', title: t('toolSocial'), category: t('menuCreate'), icon: Share2, action: () => navigate('/social-pack') },
      { id: 'seo', title: t('toolSeoStudio'), category: t('menuOptimize'), icon: Globe, action: () => navigate('/seo-studio') },
      { id: 'bg', title: t('toolBackground'), category: t('menuOptimize'), icon: Layers, action: () => navigate('/background-remover') },
      { id: 'projects', title: t('toolProjects'), category: t('menuLibrary'), icon: Folder, action: () => navigate('/projects') },
      { id: 'history', title: t('toolHistory'), category: t('menuLibrary'), icon: History, action: () => navigate('/history') },
      { id: 'favorites', title: t('toolFavorites'), category: t('menuLibrary'), icon: Heart, action: () => navigate('/favorites') },
      { id: 'brand', title: t('toolBrandKit'), category: t('menuBrand'), icon: Palette, action: () => navigate('/brand-kit') },
      { id: 'theme', title: t('cmdToggleTheme'), category: t('toolSettings'), icon: resolvedTheme === 'dark' ? Sun : Moon, action: () => toggleTheme() },
      { id: 'lang_en', title: 'English (EN)', category: t('cmdSwitchLang'), icon: Languages, active: language === 'en', action: () => setLanguage('en') },
      { id: 'lang_hi', title: 'हिन्दी (Hindi)', category: t('cmdSwitchLang'), icon: Languages, active: language === 'hi', action: () => setLanguage('hi') },
      { id: 'lang_hg', title: 'Hinglish (EN + हि)', category: t('cmdSwitchLang'), icon: Sparkles, active: language === 'hinglish', action: () => setLanguage('hinglish') },
    ],
    [t, language, resolvedTheme, navigate, setLanguage, toggleTheme]
  );

  const filteredActions = useMemo(() => {
    if (!query.trim()) return quickActions;
    const q = query.toLowerCase().trim();
    return quickActions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [quickActions, query]);

  // Flat navigable list for arrow keys + Enter
  const flatItems = useMemo(() => {
    const items = [];
    filteredActions.forEach((a) => items.push({ key: a.id, run: a.action }));
    if (results) {
      (results.projects || []).forEach((p) =>
        items.push({ key: `proj_${p._id}`, run: () => navigate('/projects') })
      );
      (results.campaigns || []).forEach((c) =>
        items.push({ key: `camp_${c._id}`, run: () => navigate(`/campaign-builder?id=${c._id}`) })
      );
      (results.articles || []).forEach((a) =>
        items.push({ key: `art_${a._id}`, run: () => navigate('/article') })
      );
      (results.images || []).forEach((img) =>
        items.push({ key: `img_${img._id}`, run: () => navigate('/image') })
      );
    }
    return items;
  }, [filteredActions, results, navigate]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      setQuery('');
      setResults(null);
      setActiveIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, results]);

  useEffect(() => {
    if (!query.trim()) {
      setResults(null);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await searchService.globalSearch(query);
        if (res.success) {
          setResults(res.results);
        }
      } catch {
        // ignore transient search errors
      } finally {
        setLoading(false);
      }
    }, 240);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (flatItems.length ? (prev + 1) % flatItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          flatItems.length ? (prev - 1 + flatItems.length) % flatItems.length : 0
        );
      } else if (e.key === 'Enter' && flatItems[activeIndex]) {
        e.preventDefault();
        onClose();
        flatItems[activeIndex].run();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, flatItems, activeIndex, onClose]);

  const execute = (fn) => {
    onClose();
    fn();
  };

  let cursor = 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-start justify-center pt-[10vh] px-4 bg-[#11152B]/60 dark:bg-[#080B1A]/75 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl rounded-3xl bg-white/92 dark:bg-[#141933]/92 border border-[#6955E8]/25 dark:border-[#C4B5FD]/25 shadow-[0_32px_80px_-20px_rgba(17,21,43,0.65)] overflow-hidden backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="flex items-center px-5 py-4 border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/15 bg-[#F4F1FF]/55 dark:bg-[#11152B]/55">
              <Search className="w-5 h-5 text-[#6955E8] dark:text-[#67E8F9] mr-3 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                className="w-full bg-transparent text-[#11152B] dark:text-white placeholder-[#76709C] dark:placeholder-[#8B8FB8] outline-none text-sm sm:text-base font-medium"
                placeholder={t('cmdPlaceholder')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] text-[#433D6B] dark:text-[#C4B5FD] bg-white dark:bg-[#1C2244] border border-[#6955E8]/20 dark:border-[#C4B5FD]/20 rounded-md font-mono shrink-0">
                ESC
              </kbd>
            </div>

            {/* Results & Quick Actions */}
            <div className="max-h-[58vh] overflow-y-auto p-3 space-y-4 custom-scrollbar">
              {filteredActions.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#76709C] dark:text-[#8B8FB8] px-3 py-1.5">
                    {t('cmdQuickActions')}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mt-1">
                    {filteredActions.map((action) => {
                      const idx = cursor++;
                      const isSelected = activeIndex === idx;
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.id}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => execute(action.action)}
                          className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl text-left border transition-all ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#6955E8]/14 to-[#DCE5FF]/45 dark:from-[#6955E8]/35 dark:to-[#27205C]/70 border-[#6955E8]/30 dark:border-[#C4B5FD]/35'
                              : 'border-transparent hover:bg-[#F4F1FF] dark:hover:bg-[#1C2244]/70'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-gradient-to-br from-[#6955E8] to-[#27205C] text-white'
                                  : 'bg-[#F4F1FF] dark:bg-[#1C2244] text-[#6955E8] dark:text-[#C4B5FD]'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#11152B] dark:text-white truncate">
                                {action.title}
                              </p>
                              <p className="text-[10px] text-[#76709C] dark:text-[#8B8FB8] truncate">
                                {action.category}
                              </p>
                            </div>
                          </div>
                          {action.active ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                              {t('active')}
                            </span>
                          ) : isSelected ? (
                            <ArrowRight className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#67E8F9] shrink-0" />
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {loading && (
                <div className="py-5 text-center text-[#6955E8] dark:text-[#C4B5FD] text-xs font-semibold animate-pulse">
                  {t('cmdSearching')}
                </div>
              )}

              {!loading && results && (
                <div className="space-y-3">
                  {results.projects?.length > 0 && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#67E8F9] px-3 py-1">
                        {t('toolProjects')} ({results.projects.length})
                      </p>
                      {results.projects.map((p) => {
                        const idx = cursor++;
                        const isSelected = activeIndex === idx;
                        return (
                          <button
                            key={p._id}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => execute(() => navigate('/projects'))}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-colors ${
                              isSelected ? 'bg-[#6955E8]/15 dark:bg-[#6955E8]/35' : 'hover:bg-[#F4F1FF] dark:hover:bg-[#1C2244]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <Folder className="w-4 h-4 text-[#6955E8] dark:text-[#C4B5FD] shrink-0" />
                              <span className="text-xs font-semibold text-[#11152B] dark:text-white truncate">
                                {p.name}
                              </span>
                            </div>
                            <span className="text-[10px] text-[#76709C] dark:text-[#8B8FB8]">
                              {p.category}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {results.articles?.length > 0 && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#67E8F9] px-3 py-1">
                        {t('filterArticles')} ({results.articles.length})
                      </p>
                      {results.articles.map((a) => {
                        const idx = cursor++;
                        const isSelected = activeIndex === idx;
                        return (
                          <button
                            key={a._id}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => execute(() => navigate('/article'))}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-colors ${
                              isSelected ? 'bg-[#6955E8]/15 dark:bg-[#6955E8]/35' : 'hover:bg-[#F4F1FF] dark:hover:bg-[#1C2244]'
                            }`}
                          >
                            <BookOpen className="w-4 h-4 text-[#6955E8] dark:text-[#C4B5FD] shrink-0" />
                            <span className="text-xs font-semibold text-[#11152B] dark:text-white truncate">
                              {a.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {results.images?.length > 0 && (
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#67E8F9] px-3 py-1">
                        {t('filterImages')} ({results.images.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                        {results.images.map((img) => {
                          const idx = cursor++;
                          const isSelected = activeIndex === idx;
                          return (
                            <button
                              key={img._id}
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={() => execute(() => navigate('/image'))}
                              className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-colors ${
                                isSelected
                                  ? 'bg-[#6955E8]/15 border-[#6955E8]/30 dark:bg-[#6955E8]/30'
                                  : 'border-[#6955E8]/12 dark:border-[#C4B5FD]/12 hover:bg-[#F4F1FF] dark:hover:bg-[#1C2244]'
                              }`}
                            >
                              <img
                                src={img.imageUrl || img.previewUrl}
                                alt=""
                                className="w-10 h-10 object-cover rounded-lg bg-[#11152B] shrink-0"
                              />
                              <p className="text-xs text-[#11152B] dark:text-[#F4F1FF] line-clamp-2">
                                {img.prompt}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {filteredActions.length === 0 &&
                    !results.campaigns?.length &&
                    !results.projects?.length &&
                    !results.articles?.length &&
                    !results.images?.length && (
                      <div className="py-8 text-center text-[#76709C] dark:text-[#C7C4E2] text-xs">
                        {t('cmdNoResults')} &ldquo;{query}&rdquo;
                      </div>
                    )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-2.5 border-t border-[#6955E8]/12 dark:border-[#C4B5FD]/15 bg-[#F4F1FF]/55 dark:bg-[#11152B]/65 flex items-center justify-between text-[11px] text-[#76709C] dark:text-[#8B8FB8]">
              <span>{t('cmdKeyboardHint')}</span>
              <kbd className="px-1.5 py-0.5 bg-white dark:bg-[#1C2244] border border-[#6955E8]/20 dark:border-[#C4B5FD]/20 rounded text-[#433D6B] dark:text-[#C4B5FD] font-mono">
                Ctrl+K
              </kbd>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
