import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  Moon,
  Sun,
  ChevronDown,
  Plus,
  Check,
  Search,
  User,
  Settings,
  LogOut,
} from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { useProject } from '../../context/ProjectContext';

export const DashboardHeader = ({ onMenuClick, onOpenPalette }) => {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { projects, activeProject, setActiveProject, createQuickProject } = useProject();
  const location = useLocation();
  const navigate = useNavigate();

  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [creatingProject, setCreatingProject] = useState(false);
  const projectRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (projectRef.current && !projectRef.current.contains(e.target)) {
        setProjectMenuOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getTitle = (pathname) => {
    if (pathname.includes('/brief')) return 'Creative Brief';
    if (pathname.includes('/research')) return 'Research Studio';
    if (pathname.includes('/article') || pathname.includes('/tools/article')) return t('toolArticle');
    if (pathname.includes('/titles') || pathname.includes('/tools/titles')) return t('toolTitles');
    if (pathname.includes('/image') || pathname.includes('/tools/image')) return t('toolImage');
    if (pathname.includes('/background')) return t('toolBackground');
    if (pathname.includes('/projects')) return 'Projects & Collections';
    if (pathname.includes('/canvas')) return 'Creative Canvas';
    if (pathname.includes('/brand-kit')) return 'Brand Kit';
    if (pathname.includes('/seo-studio')) return 'SEO Studio';
    if (pathname.includes('/social-pack')) return 'Social Content Pack';
    if (pathname.includes('/quality-center')) return 'Quality Center';
    if (pathname.includes('/templates')) return 'Templates';
    if (pathname.includes('/export')) return 'Export Center';
    if (pathname.includes('/favorites')) return 'Favorites';
    if (pathname.includes('/history')) return t('toolHistory');
    if (pathname.includes('/profile')) return t('toolProfile');
    if (pathname.includes('/settings')) return t('toolSettings');
    return t('navDashboard');
  };

  const handleQuickCreate = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    setCreatingProject(true);
    await createQuickProject(newProjectName.trim());
    setNewProjectName('');
    setCreatingProject(false);
    setProjectMenuOpen(false);
  };

  const handleLogout = () => {
    setProfileMenuOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-white/75 dark:bg-[#11152B]/75 backdrop-blur-xl border-b border-[#6955E8]/15 dark:border-[#C4B5FD]/15 px-4 sm:px-6 flex items-center justify-between gap-3 transition-colors">
      {/* Left: Mobile Trigger + Page Title + Project Selector */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl text-[#433D6B] hover:text-[#11152B] dark:text-[#C4B5FD] dark:hover:text-white bg-[#F4F1FF]/80 dark:bg-[#1C2244]/80 border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 transition-colors"
          aria-label="Open navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-gradient-to-br from-[#6955E8] to-[#67E8F9] shrink-0" />
          <h1 className="text-sm font-bold text-[#11152B] dark:text-white font-display truncate">
            {getTitle(location.pathname)}
          </h1>
        </div>

        {/* Global Project Switcher Dropdown */}
        <div className="relative" ref={projectRef}>
          <button
            onClick={() => setProjectMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F4F1FF]/90 dark:bg-[#1C2244]/80 hover:bg-[#ECE7FF] dark:hover:bg-[#27205C]/80 border border-[#6955E8]/18 dark:border-[#C4B5FD]/22 text-xs font-semibold text-[#27205C] dark:text-[#F4F1FF] transition-all shadow-xs"
          >
            <div
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: activeProject?.color || '#6955E8' }}
            />
            <span className="truncate max-w-[110px] sm:max-w-[175px]">
              {activeProject?.name || 'Select Project'}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#76709C] dark:text-[#C4B5FD] transition-transform duration-200 ${
                projectMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {projectMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 mt-2 w-72 p-2.5 rounded-2xl bg-white/95 dark:bg-[#161B36]/95 backdrop-blur-xl border border-[#6955E8]/20 dark:border-[#C4B5FD]/22 shadow-2xl space-y-2 z-50"
              >
                <div className="px-2 py-1 flex items-center justify-between text-[10px] font-bold text-[#76709C] dark:text-[#8B8FB8] uppercase tracking-[0.14em]">
                  <span>Active Project</span>
                  <Link
                    to="/projects"
                    onClick={() => setProjectMenuOpen(false)}
                    className="text-[#6955E8] dark:text-[#67E8F9] hover:underline capitalize tracking-normal"
                  >
                    Manage →
                  </Link>
                </div>

                <div className="max-h-48 overflow-y-auto space-y-1 text-xs custom-scrollbar">
                  {projects.length > 0 ? (
                    projects.map((p) => {
                      const isSelected =
                        (activeProject?._id || activeProject?.id) === (p._id || p.id);
                      return (
                        <button
                          key={p._id || p.id}
                          onClick={() => {
                            setActiveProject(p);
                            setProjectMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors ${
                            isSelected
                              ? 'bg-gradient-to-r from-[#6955E8]/15 to-[#DCE5FF]/50 dark:from-[#6955E8]/35 dark:to-[#27205C]/60 text-[#27205C] dark:text-white font-bold'
                              : 'text-[#433D6B] dark:text-[#C7C4E2] hover:bg-[#F4F1FF] dark:hover:bg-[#27205C]/45'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 truncate">
                            <div
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: p.color || '#6955E8' }}
                            />
                            <span className="truncate">{p.name}</span>
                          </div>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#67E8F9] shrink-0" />
                          )}
                        </button>
                      );
                    })
                  ) : (
                    <p className="px-2 py-3 text-[11px] text-[#76709C] dark:text-[#8B8FB8] text-center">
                      No projects yet — create one below.
                    </p>
                  )}
                </div>

                {/* Quick Create Project Input */}
                <form
                  onSubmit={handleQuickCreate}
                  className="pt-2 border-t border-[#6955E8]/12 dark:border-[#C4B5FD]/15"
                >
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={newProjectName}
                      onChange={(e) => setNewProjectName(e.target.value)}
                      placeholder="+ New project name..."
                      className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-[#F4F1FF] dark:bg-[#11152B] border border-[#6955E8]/18 dark:border-[#C4B5FD]/22 text-[#11152B] dark:text-white placeholder-[#76709C] focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35 focus:border-[#6955E8]"
                    />
                    <button
                      type="submit"
                      disabled={creatingProject || !newProjectName.trim()}
                      className="p-1.5 rounded-xl bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white hover:opacity-90 disabled:opacity-40 transition-opacity"
                      aria-label="Create project"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right: Search, Language, Theme, Avatar Profile Dropdown */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Command Palette / Search */}
        <button
          onClick={onOpenPalette}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F4F1FF]/85 dark:bg-[#1C2244]/80 hover:bg-[#ECE7FF] dark:hover:bg-[#27205C]/80 border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 text-xs text-[#433D6B] dark:text-[#C7C4E2] transition-all"
          title="Search or Run Command (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#C4B5FD]" />
          <span className="hidden md:inline font-medium">Search...</span>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] bg-white/80 dark:bg-[#11152B]/80 text-[#433D6B] dark:text-[#C4B5FD] rounded-md font-mono border border-[#6955E8]/15 dark:border-[#C4B5FD]/20">
            Ctrl+K
          </kbd>
        </button>

        {/* Language Switcher */}
        <div className="hidden sm:flex items-center bg-[#F4F1FF]/90 dark:bg-[#1C2244]/80 p-0.5 rounded-full border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 text-xs">
          <button
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
              language === 'en'
                ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white shadow-xs'
                : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('hi')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${
              language === 'hi'
                ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white shadow-xs'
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
          className="p-2 rounded-full text-[#433D6B] hover:text-[#6955E8] dark:text-[#C4B5FD] dark:hover:text-white bg-[#F4F1FF]/85 dark:bg-[#1C2244]/80 border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 hover:border-[#6955E8]/35 transition-all"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        {/* User Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileMenuOpen((prev) => !prev)}
            aria-label="Open profile menu"
            aria-expanded={profileMenuOpen}
            className="flex items-center gap-1.5 pl-1 pr-1.5 py-0.5 rounded-full hover:bg-[#F4F1FF] dark:hover:bg-[#1C2244] transition-colors"
          >
            <Avatar name={user?.name || 'User'} size="sm" />
            <ChevronDown
              className={`hidden sm:block w-3.5 h-3.5 text-[#76709C] dark:text-[#C4B5FD] transition-transform duration-200 ${
                profileMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {profileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 mt-2 w-56 p-2 rounded-2xl bg-white/95 dark:bg-[#161B36]/95 backdrop-blur-xl border border-[#6955E8]/20 dark:border-[#C4B5FD]/22 shadow-2xl z-50 space-y-1"
              >
                <div className="px-3 py-2 border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/15 mb-1">
                  <p className="text-xs font-bold text-[#11152B] dark:text-white truncate">
                    {user?.name || 'Creator'}
                  </p>
                  <p className="text-[11px] text-[#76709C] dark:text-[#8B8FB8] truncate">
                    {user?.email}
                  </p>
                </div>

                <Link
                  to="/profile"
                  onClick={() => setProfileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#433D6B] dark:text-[#C7C4E2] hover:bg-[#F4F1FF] dark:hover:bg-[#27205C]/55 hover:text-[#11152B] dark:hover:text-white transition-colors"
                >
                  <User className="w-4 h-4 text-[#6955E8] dark:text-[#C4B5FD]" />
                  <span>{t('toolProfile')}</span>
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setProfileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[#433D6B] dark:text-[#C7C4E2] hover:bg-[#F4F1FF] dark:hover:bg-[#27205C]/55 hover:text-[#11152B] dark:hover:text-white transition-colors"
                >
                  <Settings className="w-4 h-4 text-[#6955E8] dark:text-[#C4B5FD]" />
                  <span>{t('toolSettings')}</span>
                </Link>

                <div className="pt-1 border-t border-[#6955E8]/12 dark:border-[#C4B5FD]/15">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t('navLogout')}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
