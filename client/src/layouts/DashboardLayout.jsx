import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sidebar } from '../components/layout/Sidebar';
import { DashboardHeader } from '../components/layout/DashboardHeader';
import { CommandPaletteModal } from '../components/common/CommandPaletteModal';

export const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem('createforge_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });
  const location = useLocation();

  const toggleSidebarCollapse = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('createforge_sidebar_collapsed', String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    const p = location.pathname;
    let title = 'CreateForge AI';
    if (p.includes('/article')) title = 'Article Generator — CreateForge AI';
    else if (p.includes('/titles')) title = 'Blog Titles — CreateForge AI';
    else if (p.includes('/image')) title = 'Image Generator — CreateForge AI';
    else if (p.includes('/social-pack') || p.includes('/social')) title = 'Social Content — CreateForge AI';
    else if (p.includes('/seo')) title = 'SEO Studio — CreateForge AI';
    else if (p.includes('/background')) title = 'Background Remover — CreateForge AI';
    else if (p.includes('/projects')) title = 'Projects — CreateForge AI';
    else if (p.includes('/history')) title = 'History — CreateForge AI';
    else if (p.includes('/favorites')) title = 'Favorites — CreateForge AI';
    else if (p.includes('/brand-kit')) title = 'Brand Kit — CreateForge AI';
    else if (p.includes('/quality')) title = 'Quality Center — CreateForge AI';
    else if (p.includes('/profile')) title = 'Profile — CreateForge AI';
    else if (p.includes('/settings')) title = 'Settings — CreateForge AI';
    else if (p.includes('/campaign')) title = 'Campaign Builder — CreateForge AI';
    else if (p.includes('/launch-readiness')) title = 'Launch Readiness — CreateForge AI';
    else if (p.includes('/dashboard') || p.includes('/workspace')) title = 'Dashboard — CreateForge AI';
    document.title = title;
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#F4F1FF] dark:bg-[#11152B] text-[#11152B] dark:text-[#F4F1FF] transition-colors relative overflow-x-clip">
      {/* Soft ambient workspace lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_55%_40%_at_85%_0%,rgba(105,85,232,0.11),transparent_65%),radial-gradient(ellipse_45%_35%_at_18%_100%,rgba(103,232,249,0.09),transparent_65%)] dark:bg-[radial-gradient(ellipse_55%_40%_at_85%_0%,rgba(105,85,232,0.22),transparent_65%),radial-gradient(ellipse_45%_35%_at_18%_100%,rgba(103,232,249,0.1),transparent_65%)]"
      />

      <CommandPaletteModal isOpen={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <Sidebar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebarCollapse}
      />
      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        <DashboardHeader
          onMenuClick={() => setMobileOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};
