import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export const MainLayout = () => {
  const location = useLocation();

  useEffect(() => {
    const p = location.pathname;
    if (p === '/login') document.title = 'Sign In — CreateForge AI';
    else if (p === '/register') document.title = 'Create Account — CreateForge AI';
    else if (p === '/404') document.title = 'Page Not Found — CreateForge AI';
    else document.title = 'CreateForge AI — Your Imagination. Powered by AI.';
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F3FF] dark:bg-[#11152B] text-[#11152B] dark:text-[#F5F3FF] transition-colors duration-300">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
