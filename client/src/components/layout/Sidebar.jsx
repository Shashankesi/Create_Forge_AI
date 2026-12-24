import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CreateForgeLogo } from '../brand/CreateForgeLogo';
import { Avatar } from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  LayoutDashboard,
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
  User,
  Settings,
  LogOut,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

export const Sidebar = ({
  mobileOpen,
  setMobileOpen,
  collapsed = false,
  onToggleCollapse,
}) => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navGroups = [
    {
      title: t('menuWorkspace'),
      items: [{ name: t('navDashboard'), path: '/dashboard', icon: LayoutDashboard }],
    },
    {
      title: t('menuCreate'),
      items: [
        { name: t('toolArticle'), path: '/article', icon: BookOpen },
        { name: t('toolTitles'), path: '/titles', icon: Heading },
        { name: t('toolImage'), path: '/image', icon: ImageIcon },
        { name: t('toolSocial'), path: '/social-pack', icon: Share2 },
      ],
    },
    {
      title: t('menuOptimize'),
      items: [
        { name: t('toolSeoStudio'), path: '/seo-studio', icon: Globe },
        { name: t('toolBackground'), path: '/background-remover', icon: Layers },
      ],
    },
    {
      title: t('menuLibrary'),
      items: [
        { name: t('toolProjects'), path: '/projects', icon: Folder },
        { name: t('toolHistory'), path: '/history', icon: History },
        { name: t('toolFavorites'), path: '/favorites', icon: Heart },
      ],
    },
    {
      title: t('menuBrand'),
      items: [{ name: t('toolBrandKit'), path: '/brand-kit', icon: Palette }],
    },
    {
      title: t('menuAccount'),
      items: [
        { name: t('toolProfile'), path: '/profile', icon: User },
        { name: t('toolSettings'), path: '/settings', icon: Settings },
      ],
    },
  ];

  const renderSidebarContent = (isCollapsed = false, isMobile = false) => (
    <div className="flex flex-col h-full bg-white/75 dark:bg-[#11152B]/78 backdrop-blur-xl border-r border-[#6955E8]/15 dark:border-[#C4B5FD]/15 shadow-[4px_0_32px_-16px_rgba(39,32,92,0.12)] transition-colors select-none">
      {/* Header */}
      <div
        className={`h-16 flex items-center border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/12 ${
          isCollapsed ? 'justify-center px-2' : 'justify-between px-4'
        }`}
      >
        <NavLink
          to="/dashboard"
          onClick={() => isMobile && setMobileOpen(false)}
          className="flex items-center min-w-0"
        >
          <CreateForgeLogo markSize={28} compact={isCollapsed} />
        </NavLink>

        {isMobile ? (
          <button
            onClick={() => setMobileOpen(false)}
            aria-label={t('closeNav')}
            className="p-1.5 rounded-xl text-[#433D6B] hover:text-[#11152B] dark:text-[#C4B5FD] dark:hover:text-white hover:bg-[#F4F1FF] dark:hover:bg-[#27205C]/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        ) : !isCollapsed && onToggleCollapse ? (
          <button
            onClick={onToggleCollapse}
            title={t('collapseSidebar')}
            aria-label={t('collapseSidebar')}
            className="p-1.5 rounded-lg text-[#76709C] hover:text-[#6955E8] dark:text-[#8B8FB8] dark:hover:text-[#C4B5FD] hover:bg-[#F4F1FF] dark:hover:bg-[#27205C]/60 transition-colors"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        ) : null}
      </div>

      {/* Expand trigger when collapsed */}
      {isCollapsed && !isMobile && onToggleCollapse && (
        <div className="pt-3 flex justify-center">
          <button
            onClick={onToggleCollapse}
            title={t('expandSidebar')}
            aria-label={t('expandSidebar')}
            className="p-2 rounded-xl text-[#76709C] hover:text-[#6955E8] dark:text-[#8B8FB8] dark:hover:text-[#C4B5FD] hover:bg-[#F4F1FF] dark:hover:bg-[#27205C]/60 transition-colors"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Groups */}
      <nav
        aria-label="Workspace navigation"
        className={`flex-1 overflow-y-auto py-4 custom-scrollbar ${
          isCollapsed ? 'px-2 space-y-4' : 'px-3 space-y-5'
        }`}
      >
        {navGroups.map((group) => (
          <div key={group.title} className="space-y-1">
            {!isCollapsed ? (
              <div className="px-3 pb-1 text-[10px] font-bold text-[#76709C] dark:text-[#8B8FB8] uppercase tracking-[0.14em]">
                {group.title}
              </div>
            ) : (
              <div className="mx-3 my-1.5 h-px bg-[#6955E8]/12 dark:bg-[#C4B5FD]/12" />
            )}

            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => isMobile && setMobileOpen(false)}
                  title={isCollapsed ? item.name : undefined}
                  className={({ isActive }) =>
                    `relative group flex items-center rounded-xl text-xs font-medium transition-all duration-200 ${
                      isCollapsed
                        ? 'justify-center p-2.5'
                        : 'gap-3 px-3 py-2.5'
                    } ${
                      isActive
                        ? 'text-[#27205C] dark:text-white font-semibold'
                        : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white hover:bg-[#F4F1FF]/90 dark:hover:bg-[#27205C]/45'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId={isMobile ? 'cfSidebarActiveMobile' : 'cfSidebarActive'}
                          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6955E8]/16 via-[#8B5CF6]/12 to-[#67E8F9]/10 dark:from-[#6955E8]/40 dark:via-[#27205C]/80 dark:to-[#8B5CF6]/20 border border-[#6955E8]/25 dark:border-[#C4B5FD]/30 shadow-[0_6px_18px_-10px_rgba(105,85,232,0.55)] -z-10"
                        />
                      )}
                      {isActive && !isCollapsed && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-gradient-to-b from-[#6955E8] to-[#67E8F9]" />
                      )}
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                          isActive
                            ? 'text-[#6955E8] dark:text-[#67E8F9]'
                            : 'text-[#76709C] dark:text-[#8B8FB8] group-hover:text-[#6955E8] dark:group-hover:text-[#C4B5FD]'
                        }`}
                      />
                      {!isCollapsed && (
                        <span className="truncate">{item.name}</span>
                      )}

                      {/* Floating tooltip when collapsed */}
                      {isCollapsed && (
                        <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-150 fixed left-[84px] z-50 px-2.5 py-1.5 rounded-lg bg-[#11152B] dark:bg-[#27205C] text-white text-[11px] font-semibold shadow-xl border border-[#C4B5FD]/25 whitespace-nowrap">
                          {item.name}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User Footer */}
      <div className="p-3 border-t border-[#6955E8]/12 dark:border-[#C4B5FD]/12">
        {isCollapsed ? (
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => navigate('/profile')}
              title={user?.name || 'Profile'}
              className="rounded-full ring-2 ring-transparent hover:ring-[#6955E8]/40 transition-all"
            >
              <Avatar name={user?.name || 'Creator'} size="sm" />
            </button>
            <button
              onClick={handleLogout}
              title={t('navLogout')}
              aria-label={t('navLogout')}
              className="p-2 rounded-xl text-[#76709C] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between p-2.5 rounded-2xl bg-[#F4F1FF]/85 dark:bg-[#1C2244]/70 border border-[#6955E8]/12 dark:border-[#C4B5FD]/15">
            <button
              onClick={() => {
                if (isMobile) setMobileOpen(false);
                navigate('/profile');
              }}
              className="flex items-center gap-2.5 min-w-0 text-left flex-1 hover:opacity-90 transition-opacity"
            >
              <Avatar name={user?.name || 'Creator'} size="sm" />
              <div className="min-w-0">
                <span className="block text-xs font-bold text-[#11152B] dark:text-white truncate">
                  {user?.name || 'Creator'}
                </span>
                <span className="block text-[10px] text-[#76709C] dark:text-[#8B8FB8] truncate">
                  {user?.email}
                </span>
              </div>
            </button>

            <button
              onClick={handleLogout}
              title={t('navLogout')}
              aria-label={t('navLogout')}
              className="p-1.5 rounded-lg text-[#76709C] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Collapsible Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 78 : 260 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block h-screen sticky top-0 shrink-0 z-40 overflow-visible"
      >
        {renderSidebarContent(collapsed, false)}
      </motion.aside>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#11152B]/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl z-10"
            >
              {renderSidebarContent(false, true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
