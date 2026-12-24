import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Heading,
  Image as ImageIcon,
  Share2,
  Globe,
  Sparkles,
  Folder,
  ArrowRight,
  Layers,
  Plus,
  Compass,
  FileText,
  CalendarDays,
  Paperclip,
  Mic,
  Bookmark,
  X,
  Wand2,
  Trash2,
  Clock,
  Lightbulb,
  Megaphone,
  TrendingUp,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { CreateForgeOrb3D } from '../components/common/CreateForgeOrb3D';
import { SpotlightCard } from '../components/common/SpotlightCard';
import { AmbientParticles } from '../components/common/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useProject } from '../context/ProjectContext';
import { useToast } from '../context/ToastContext';
import { formatDate, formatFullDate, formatNumber } from '../i18n/format';
import { historyService } from '../services/historyService';
import { projectService } from '../services/projectService';

const AnimatedCounter = ({ value = 0, language = 'en' }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    if (target === 0) {
      setDisplay(0);
      return;
    }
    const duration = 600;
    const start = performance.now();
    let frameId;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <span>{formatNumber(display, language)}</span>;
};

export const DashboardPage = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { activeProject, setActiveProject, createQuickProject } = useProject();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const engineRef = useRef(null);
  const textareaRef = useRef(null);

  const [promptInput, setPromptInput] = useState('');
  const [modeSelection, setModeSelection] = useState('auto'); // 'auto' | 'article' | 'titles' | 'image' | 'social' | 'seo'
  const [detectedWorkflow, setDetectedWorkflow] = useState('article');
  const [uploadedSourceName, setUploadedSourceName] = useState('');
  const [attachedText, setAttachedText] = useState('');

  const [history, setHistory] = useState([]);
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  // Continue section filter & delete confirmation
  const [workFilter, setWorkFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // New project creation modal
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [creatingProject, setCreatingProject] = useState(false);

  const rotatingPlaceholders = [
    t('enginePlaceholder1'),
    t('enginePlaceholder2'),
    t('enginePlaceholder3'),
    t('enginePlaceholder4'),
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % 4);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      const [historyRes, statsRes, projectsRes] = await Promise.all([
        historyService.getHistory({ limit: 30 }).catch(() => null),
        historyService.getUserStats().catch(() => null),
        projectService.getProjects().catch(() => null),
      ]);

      if (historyRes?.success && historyRes.data) {
        setHistory(historyRes.data.history || []);
      }
      if (statsRes?.success && statsRes.data) {
        setStats(statsRes.data);
      }
      if (projectsRes?.success && projectsRes.data) {
        setProjects(projectsRes.data.projects || []);
      }
    } catch (err) {
      console.warn('Dashboard data load notice:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, [activeProject]);

  // Real keyword-based workflow intent detection
  useEffect(() => {
    const text = promptInput.toLowerCase();
    if (!text.trim()) {
      setDetectedWorkflow('article');
      return;
    }
    if (
      text.includes('image') ||
      text.includes('artwork') ||
      text.includes('photo') ||
      text.includes('picture') ||
      text.includes('visual') ||
      text.includes('landscape') ||
      text.includes('banner') ||
      text.includes('cover')
    ) {
      setDetectedWorkflow('image');
    } else if (
      text.includes('title') ||
      text.includes('headline') ||
      text.includes('hook')
    ) {
      setDetectedWorkflow('titles');
    } else if (
      text.includes('social') ||
      text.includes('linkedin') ||
      text.includes('tweet') ||
      text.includes('twitter') ||
      text.includes('instagram') ||
      text.includes('campaign') ||
      text.includes('caption') ||
      text.includes('thread')
    ) {
      setDetectedWorkflow('social');
    } else if (text.includes('seo') || text.includes('keyword') || text.includes('meta')) {
      setDetectedWorkflow('seo');
    } else {
      setDetectedWorkflow('article');
    }
  }, [promptInput]);

  const activeWorkflow = modeSelection === 'auto' ? detectedWorkflow : modeSelection;

  const handleCreateFromAnything = (e) => {
    e?.preventDefault();
    const prompt = promptInput.trim();
    if (!prompt && !attachedText) return;

    const navPayload = {
      initialTopic: prompt || uploadedSourceName || 'Creative Asset',
      attachedText: attachedText || '',
      sourceName: uploadedSourceName || '',
    };

    if (activeWorkflow === 'article') {
      navigate('/article', { state: { ...navPayload, initialContent: attachedText } });
    } else if (activeWorkflow === 'titles') {
      navigate('/titles', { state: { ...navPayload, articleText: attachedText } });
    } else if (activeWorkflow === 'image') {
      navigate('/image', { state: { initialPrompt: prompt } });
    } else if (activeWorkflow === 'social') {
      navigate('/social-pack', { state: { ...navPayload, articleText: attachedText } });
    } else if (activeWorkflow === 'seo') {
      navigate('/seo-studio', { state: { initialText: attachedText || prompt } });
    }
  };

  const handleSelectInspiration = (prompt, targetMode) => {
    setPromptInput(prompt);
    setModeSelection(targetMode);
    engineRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => textareaRef.current?.focus(), 380);
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    setCreatingProject(true);
    try {
      await createQuickProject(newProjectName.trim());
      showToast(t('newProjectCreatedToast'), 'success');
      setNewProjectName('');
      setShowProjectModal(false);
      await loadDashboardData();
    } catch {
      showToast(t('toastErrorGeneric'), 'error');
    } finally {
      setCreatingProject(false);
    }
  };

  const handleDeleteHistory = async (id) => {
    try {
      await historyService.deleteHistoryItem(id);
      setHistory((prev) => prev.filter((item) => (item._id || item.id) !== id));
      setConfirmDeleteId(null);
      showToast(t('itemDeletedToast'), 'info');
    } catch {
      showToast(t('toastErrorGeneric'), 'error');
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t('greetingMorning');
    if (hour < 18) return t('greetingAfternoon');
    return t('greetingEvening');
  };

  const formattedDate = formatFullDate(new Date(), language);
  const firstName = user?.name?.trim()?.split(' ')[0] || 'Creator';

  // Compute genuine "Creations This Week" from real timestamps
  const creationsThisWeek = useMemo(() => {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return history.filter((item) => {
      const ts = new Date(item.createdAt).getTime();
      return !Number.isNaN(ts) && ts >= weekAgo;
    }).length;
  }, [history]);

  // Filtered "Continue Where You Left Off" items
  const filteredHistory = useMemo(() => {
    if (workFilter === 'all') return history.slice(0, 6);
    return history.filter((item) => item.tool === workFilter).slice(0, 6);
  }, [history, workFilter]);

  // Real-data clickable bento overview stats
  const statCards = stats
    ? [
        {
          label: t('statProjects'),
          value: stats.projects ?? projects.length,
          icon: Folder,
          to: '/projects',
          gradient: 'from-[#6955E8] to-[#27205C]',
          color: 'text-[#6955E8] dark:text-[#C4B5FD]',
        },
        {
          label: t('statThisWeek'),
          value: creationsThisWeek,
          icon: TrendingUp,
          to: '/history',
          gradient: 'from-[#8B5CF6] to-[#F0ABFC]',
          color: 'text-[#27205C] dark:text-[#F0ABFC]',
        },
        {
          label: t('statImages'),
          value: stats.images || 0,
          icon: ImageIcon,
          to: '/history',
          gradient: 'from-[#67E8F9] to-[#3B82F6]',
          color: 'text-[#27205C] dark:text-[#67E8F9]',
        },
        {
          label: t('statSaved'),
          value: stats.saved || 0,
          icon: Bookmark,
          to: '/favorites',
          gradient: 'from-[#14B8A6] to-[#6955E8]',
          color: 'text-[#0F766E] dark:text-[#67E8F9]',
        },
      ]
    : [];

  const quickCreateTools = [
    {
      id: 'article',
      name: t('qcArticleTitle'),
      desc: t('qcArticleDesc'),
      icon: BookOpen,
      path: '/article',
      badge: t('qcArticleBadge'),
      gradient: 'from-violet-600 to-indigo-800',
      spotlight: 'rgba(139, 92, 246, 0.22)',
    },
    {
      id: 'titles',
      name: t('qcTitlesTitle'),
      desc: t('qcTitlesDesc'),
      icon: Heading,
      path: '/titles',
      badge: t('qcTitlesBadge'),
      gradient: 'from-blue-500 to-indigo-600',
      spotlight: 'rgba(59, 130, 246, 0.2)',
    },
    {
      id: 'image',
      name: t('qcImageTitle'),
      desc: t('qcImageDesc'),
      icon: ImageIcon,
      path: '/image',
      badge: t('qcImageBadge'),
      gradient: 'from-pink-500 to-purple-600',
      spotlight: 'rgba(240, 171, 252, 0.25)',
    },
    {
      id: 'social',
      name: t('qcSocialTitle'),
      desc: t('qcSocialDesc'),
      icon: Share2,
      path: '/social-pack',
      badge: t('qcSocialBadge'),
      gradient: 'from-cyan-400 to-blue-600',
      spotlight: 'rgba(103, 232, 249, 0.22)',
    },
    {
      id: 'seo',
      name: t('qcSeoTitle'),
      desc: t('qcSeoDesc'),
      icon: Globe,
      path: '/seo-studio',
      badge: t('qcSeoBadge'),
      gradient: 'from-indigo-500 to-[#27205C]',
      spotlight: 'rgba(99, 102, 241, 0.22)',
    },
    {
      id: 'background',
      name: t('qcBgTitle'),
      desc: t('qcBgDesc'),
      icon: Layers,
      path: '/background-remover',
      badge: t('qcBgBadge'),
      gradient: 'from-teal-500 to-emerald-600',
      spotlight: 'rgba(20, 184, 166, 0.22)',
    },
  ];

  const modeOptions = [
    { id: 'auto', label: t('engineOptAuto'), icon: Sparkles },
    { id: 'article', label: t('engineOptArticle'), icon: BookOpen },
    { id: 'titles', label: t('engineOptTitles'), icon: Heading },
    { id: 'image', label: t('engineOptImage'), icon: ImageIcon },
    { id: 'social', label: t('engineOptSocial'), icon: Share2 },
    { id: 'seo', label: t('engineOptSeo'), icon: Globe },
  ];

  const inspirationItems = [
    { title: t('insp1Title'), prompt: t('insp1Prompt'), mode: 'article', icon: BookOpen, color: 'from-violet-500 to-indigo-700' },
    { title: t('insp2Title'), prompt: t('insp2Prompt'), mode: 'image', icon: ImageIcon, color: 'from-pink-500 to-purple-600' },
    { title: t('insp3Title'), prompt: t('insp3Prompt'), mode: 'social', icon: Share2, color: 'from-cyan-400 to-blue-600' },
    { title: t('insp4Title'), prompt: t('insp4Prompt'), mode: 'social', icon: Lightbulb, color: 'from-blue-500 to-indigo-600' },
    { title: t('insp5Title'), prompt: t('insp5Prompt'), mode: 'seo', icon: Globe, color: 'from-indigo-500 to-[#27205C]' },
    { title: t('insp6Title'), prompt: t('insp6Prompt'), mode: 'social', icon: Megaphone, color: 'from-teal-500 to-indigo-600' },
  ];

  const timelineEvents = useMemo(() => {
    const items = [];
    history.slice(0, 5).forEach((h) => {
      const label =
        typeof h.prompt === 'string'
          ? h.prompt
          : h.prompt?.topic || h.prompt?.prompt || 'Creative Asset';
      items.push({
        id: `h_${h._id || h.id}`,
        title: label,
        type: h.tool,
        date: h.createdAt,
        to:
          h.tool === 'article'
            ? '/article'
            : h.tool === 'image'
            ? '/image'
            : h.tool === 'title'
            ? '/titles'
            : '/social-pack',
      });
    });
    projects.slice(0, 3).forEach((p) => {
      items.push({
        id: `p_${p._id || p.id}`,
        title: p.name,
        type: 'project',
        date: p.updatedAt || p.createdAt,
        to: '/projects',
      });
    });
    return items
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 6);
  }, [history, projects]);

  return (
    <div className="space-y-8 pb-12">
      {/* Inline New Project Creation Modal */}
      <AnimatePresence>
        {showProjectModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowProjectModal(false)}
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#11152B]/60 backdrop-blur-md"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleCreateProject}
              className="w-full max-w-md glass-panel bg-white/95 dark:bg-[#141933]/95 rounded-3xl p-6 space-y-4 shadow-2xl border border-[#6955E8]/25 dark:border-[#C4B5FD]/25"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#11152B] dark:text-white">
                  {t('newProjectModalTitle')}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowProjectModal(false)}
                  className="p-1.5 rounded-lg text-[#76709C] hover:text-[#11152B] dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder={t('newProjectModalPlaceholder')}
                autoFocus
                required
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-[#F4F1FF] dark:bg-[#11152B] border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 text-[#11152B] dark:text-white placeholder-[#76709C] focus:outline-none focus:ring-2 focus:ring-[#6955E8]/40"
              />
              <div className="flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowProjectModal(false)}>
                  {t('cancel')}
                </Button>
                <Button type="submit" size="sm" loading={creatingProject} disabled={!newProjectName.trim()}>
                  {t('newProjectModalCreate')}
                </Button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── 1. PERSONALIZED HERO GREETING WITH 3D ORB ─── */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl glass-panel px-6 py-5 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 w-60 h-60 rounded-full bg-[#C4B5FD]/28 dark:bg-[#6955E8]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 w-52 h-52 rounded-full bg-[#67E8F9]/22 dark:bg-[#67E8F9]/12 blur-3xl"
        />

        <div className="relative z-10 flex items-center gap-4 min-w-0">
          <div className="hidden sm:block shrink-0">
            <CreateForgeOrb3D />
          </div>
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6955E8] dark:text-[#C4B5FD]">
              <CalendarDays className="w-3.5 h-3.5" />
              <span>{formattedDate}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#11152B] dark:text-white tracking-tight truncate">
              {getGreeting()}, <span className="cf-gradient-text">{firstName}</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#433D6B] dark:text-[#C7C4E2]">
              {t('dashWelcomeSubtitle')}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-2.5 shrink-0">
          {activeProject && (
            <button
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F4F1FF]/90 dark:bg-[#1C2244]/85 border border-[#6955E8]/20 dark:border-[#C4B5FD]/22 text-xs font-semibold text-[#27205C] dark:text-[#F4F1FF] hover:border-[#6955E8]/45 transition-all"
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: activeProject.color || '#6955E8' }}
              />
              <span className="truncate max-w-[150px]">{activeProject.name}</span>
            </button>
          )}
          <Button
            size="sm"
            icon={Plus}
            iconPosition="left"
            onClick={() => setShowProjectModal(true)}
          >
            {t('dashNewProject')}
          </Button>
        </div>
      </motion.section>

      {/* ─── 2. REAL-DATA BENTO WORKSPACE OVERVIEW ─── */}
      {!loading && statCards.length > 0 && (
        <section aria-label="Workspace overview" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 + idx * 0.05 }}
              >
                <Link
                  to={stat.to}
                  className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-3 hover:-translate-y-0.5 hover:border-[#6955E8]/40 transition-all group block"
                >
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold text-[#76709C] dark:text-[#C7C4E2] truncate">
                      {stat.label}
                    </span>
                    <p className={`font-display text-2xl sm:text-3xl font-extrabold mt-1 ${stat.color}`}>
                      <AnimatedCounter value={stat.value} language={language} />
                    </p>
                  </div>
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${stat.gradient} text-white flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(105,85,232,0.55)] group-hover:scale-105 transition-transform shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </section>
      )}

      {/* ─── 3. UNIVERSAL CREATION ENGINE (CENTERPIECE) ─── */}
      <motion.section
        ref={engineRef}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[1.75rem] p-[1px] bg-gradient-to-br from-[#6955E8]/75 via-[#C4B5FD]/50 to-[#67E8F9]/65 shadow-[0_24px_60px_-20px_rgba(39,32,92,0.55)]"
      >
        <div className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-gradient-to-br from-[#11152B] via-[#27205C] to-[#3B2A8F] text-white p-6 sm:p-8 lg:p-9">
          <AmbientParticles count={12} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full bg-[#67E8F9]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 w-72 h-72 rounded-full bg-[#F0ABFC]/18 blur-3xl"
          />

          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[11px] font-bold uppercase tracking-[0.16em] text-[#C4B5FD] border border-white/15">
                <Wand2 className="w-3.5 h-3.5 text-[#67E8F9]" />
                <span>{t('engineBadge')}</span>
              </div>

              {uploadedSourceName && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs border border-emerald-400/30">
                  <Paperclip className="w-3 h-3" />
                  <span className="truncate max-w-[200px]">{uploadedSourceName}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setUploadedSourceName('');
                      setAttachedText('');
                    }}
                    className="ml-0.5 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {t('engineHeading')}
              </h2>
              <p className="text-xs sm:text-sm text-[#DCE5FF]/85 max-w-2xl">
                {t('engineSubtitle')}
              </p>
            </div>

            <form onSubmit={handleCreateFromAnything} className="space-y-4">
              <div className="relative bg-white/[0.08] backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-white/20 focus-within:border-[#67E8F9]/65 focus-within:shadow-[0_0_28px_-6px_rgba(103,232,249,0.35)] transition-all">
                <div className="relative">
                  {!promptInput && (
                    <div className="pointer-events-none absolute inset-0 px-1 py-0.5 text-sm sm:text-base text-[#C4B5FD]/60 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={placeholderIdx}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.35 }}
                          className="block leading-relaxed"
                        >
                          {rotatingPlaceholders[placeholderIdx]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  )}
                  <textarea
                    ref={textareaRef}
                    rows={3}
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    aria-label={t('engineHeading')}
                    className="relative z-10 w-full px-1 py-0.5 bg-transparent text-white focus:outline-none text-sm sm:text-base resize-none custom-scrollbar leading-relaxed"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/12 mt-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F4F1FF] text-xs font-medium transition-colors border border-white/12">
                      <FileText className="w-3.5 h-3.5 text-[#C4B5FD]" />
                      <span>{t('engineAttachDoc')}</span>
                      <input
                        type="file"
                        accept=".txt,.pdf,.docx"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setUploadedSourceName(file.name);
                            const text = await file.text().catch(() => '');
                            setAttachedText(text.slice(0, 5000));
                            if (!promptInput) {
                              setPromptInput(`Turn "${file.name}" into a comprehensive article and social campaign`);
                            }
                          }
                        }}
                      />
                    </label>

                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F4F1FF] text-xs font-medium transition-colors border border-white/12">
                      <ImageIcon className="w-3.5 h-3.5 text-[#67E8F9]" />
                      <span>{t('engineAttachImage')}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setUploadedSourceName(file.name);
                            setModeSelection('image');
                            if (!promptInput) {
                              setPromptInput(`Generate a cinematic hero image inspired by "${file.name}"`);
                            }
                          }
                        }}
                      />
                    </label>

                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F4F1FF] text-xs font-medium transition-colors border border-white/12">
                      <Mic className="w-3.5 h-3.5 text-[#F0ABFC]" />
                      <span>{t('engineAttachAudio')}</span>
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setUploadedSourceName(file.name);
                            if (!promptInput) {
                              setPromptInput(`Extract key ideas from audio "${file.name}" and create an article`);
                            }
                          }
                        }}
                      />
                    </label>

                    {promptInput && (
                      <button
                        type="button"
                        onClick={() => setPromptInput('')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium text-[#C4B5FD] hover:text-white hover:bg-white/10 transition-colors"
                      >
                        <X className="w-3 h-3" />
                        <span>{t('engineClearInput')}</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!promptInput.trim() && !attachedText}
                    className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-xl bg-gradient-to-r from-[#6955E8] via-[#8B5CF6] to-[#67E8F9] text-white text-sm font-bold shadow-[0_10px_28px_-8px_rgba(105,85,232,0.85)] hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-45 disabled:hover:scale-100 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{t('engineCreateBtn')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Live Intent Detection Preview */}
              <AnimatePresence>
                {promptInput.trim() && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 rounded-2xl bg-[#11152B]/65 border border-[#C4B5FD]/25 backdrop-blur-md space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#C4B5FD]">
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#67E8F9]" />
                          {t('engineIntentHeader')}
                        </span>
                        <span className="text-[#DCE5FF]/75 capitalize tracking-normal font-medium">
                          {t('engineIntentReady')}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                        <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                          <span className="block text-[10px] text-[#C4B5FD]/75">{t('engineIntentTopic')}</span>
                          <span className="font-semibold text-white truncate block mt-0.5">
                            {promptInput.replace(/turn|create|write|generate|article|about|for|image|social/gi, '').trim() || promptInput}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                          <span className="block text-[10px] text-[#C4B5FD]/75">{t('engineIntentOutput')}</span>
                          <span className="font-semibold text-[#67E8F9] uppercase truncate block mt-0.5">
                            {activeWorkflow}
                          </span>
                        </div>
                        <div className="col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                          <span className="block text-[10px] text-[#C4B5FD]/75">{t('engineIntentType')}</span>
                          <span className="font-semibold text-[#F0ABFC] truncate block mt-0.5">
                            {modeSelection === 'auto' ? t('engineOptAuto') : modeSelection.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animated Mode Selector Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {modeOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = modeSelection === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setModeSelection(opt.id)}
                      className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                        isSelected
                          ? 'text-[#27205C] border-white'
                          : 'bg-white/10 hover:bg-white/20 text-[#F4F1FF] border-white/15'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="cfEngineModePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-white shadow-md -z-0"
                        />
                      )}
                      <Icon className="relative z-10 w-3.5 h-3.5" />
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </form>
          </div>
        </div>
      </motion.section>

      {/* ─── 4. PERSONALIZED QUICK-CREATE TOOL DOCK (3D SPOTLIGHT CARDS) ─── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-[#27205C] dark:text-[#C4B5FD] uppercase tracking-[0.16em]">
            {t('quickCreateTitle')}
          </h3>
          <span className="text-[11px] text-[#76709C] dark:text-[#8B8FB8]">
            {t('quickCreateSub')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickCreateTools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 + idx * 0.04 }}
              >
                <SpotlightCard
                  spotlightColor={tool.spotlight}
                  className="rounded-2xl glass-panel h-full"
                >
                  <Link
                    to={tool.path}
                    className="group h-full flex flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${tool.gradient} text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(39,32,92,0.45)] group-hover:scale-105 transition-transform`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F4F1FF] dark:bg-[#1C2244] text-[#6955E8] dark:text-[#C4B5FD] border border-[#6955E8]/15 dark:border-[#C4B5FD]/20">
                          {tool.badge}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-base text-[#11152B] dark:text-white group-hover:text-[#6955E8] dark:group-hover:text-[#67E8F9] transition-colors">
                        {tool.name}
                      </h4>
                      <p className="text-xs text-[#433D6B] dark:text-[#C7C4E2] mt-1.5 leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[#6955E8]/10 dark:border-[#C4B5FD]/12 flex items-center justify-between text-xs font-semibold text-[#6955E8] dark:text-[#C4B5FD]">
                      <span>{t('openToolBtn')}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── 5. CONTINUE WHERE YOU LEFT OFF + ACTIVITY TIMELINE ─── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Continue Where You Left Off (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#11152B] dark:text-white font-display">
                {t('continueTitle')}
              </h3>
              <p className="text-xs text-[#76709C] dark:text-[#C7C4E2]">
                {t('continueSubtitle')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-white/70 dark:bg-[#171D3B]/75 border border-[#6955E8]/15 dark:border-[#C4B5FD]/18">
              {[
                { id: 'all', label: t('filterAllWork') },
                { id: 'article', label: t('filterArticles') },
                { id: 'image', label: t('filterImages') },
                { id: 'social', label: t('filterSocial') },
                { id: 'title', label: t('filterTitles') },
              ].map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => setWorkFilter(chip.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    workFilter === chip.id
                      ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white shadow-xs'
                      : 'text-[#433D6B] dark:text-[#C7C4E2] hover:text-[#11152B] dark:hover:text-white'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredHistory.length > 0 ? (
              filteredHistory.map((item) => {
                const itemId = item._id || item.id;
                const promptSnippet =
                  typeof item.prompt === 'string'
                    ? item.prompt
                    : item.prompt?.topic || item.prompt?.prompt || 'Creative Asset';
                const targetRoute =
                  item.tool === 'article'
                    ? '/article'
                    : item.tool === 'image'
                    ? '/image'
                    : item.tool === 'title'
                    ? '/titles'
                    : '/social-pack';
                const previewImg =
                  item.tool === 'image' && item.result?.imageUrl?.startsWith('http')
                    ? item.result.imageUrl
                    : null;

                return (
                  <div
                    key={itemId}
                    className="p-4 rounded-2xl glass-panel flex items-center justify-between gap-4 hover:border-[#6955E8]/35 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {previewImg ? (
                        <img
                          src={previewImg}
                          alt=""
                          className="w-11 h-11 rounded-xl object-cover shrink-0 border border-[#6955E8]/15"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-[#F4F1FF] dark:bg-[#27205C]/65 border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 flex items-center justify-center shrink-0">
                          {item.tool === 'article' && <BookOpen className="w-4 h-4 text-[#6955E8] dark:text-[#C4B5FD]" />}
                          {item.tool === 'image' && <ImageIcon className="w-4 h-4 text-pink-500 dark:text-[#F0ABFC]" />}
                          {item.tool === 'title' && <Heading className="w-4 h-4 text-blue-500 dark:text-[#67E8F9]" />}
                          {item.tool === 'social' && <Share2 className="w-4 h-4 text-cyan-600 dark:text-[#67E8F9]" />}
                          {!['article', 'image', 'title', 'social'].includes(item.tool) && <FileText className="w-4 h-4 text-[#6955E8]" />}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6955E8] dark:text-[#67E8F9]">
                            {item.tool}
                          </span>
                          <span className="text-[10px] text-[#76709C] dark:text-[#8B8FB8]">
                            {formatDate(item.createdAt, language)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-[#11152B] dark:text-[#F4F1FF] truncate mt-0.5">
                          {promptSnippet}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {confirmDeleteId === itemId ? (
                        <>
                          <button
                            onClick={() => handleDeleteHistory(itemId)}
                            className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-rose-600 text-white hover:bg-rose-700 transition-colors"
                          >
                            {t('deleteConfirmAction')}
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1.5 rounded-xl text-[11px] font-medium text-[#76709C] hover:text-[#11152B] dark:hover:text-white"
                          >
                            {t('cancel')}
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            to={targetRoute}
                            state={
                              item.tool === 'image'
                                ? { initialPrompt: promptSnippet }
                                : { initialTopic: promptSnippet }
                            }
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F4F1FF] dark:bg-[#1C2244] text-[#27205C] dark:text-[#C4B5FD] hover:bg-[#6955E8] hover:text-white dark:hover:bg-[#6955E8] dark:hover:text-white transition-all"
                          >
                            {t('open')}
                          </Link>
                          <button
                            onClick={() => setConfirmDeleteId(itemId)}
                            aria-label={t('delete')}
                            className="p-2 rounded-xl text-[#76709C] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="glass-panel rounded-2xl">
                <EmptyState
                  icon={Compass}
                  title={t('noCreationsTitle')}
                  description={t('noCreationsDesc')}
                  actionLabel={t('createProjectBtn')}
                  onAction={() => setShowProjectModal(true)}
                />
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity Timeline (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#27205C] dark:text-[#C4B5FD] uppercase tracking-[0.16em]">
              {t('timelineTitle')}
            </h3>
            <Link
              to="/history"
              className="text-xs font-semibold text-[#6955E8] dark:text-[#67E8F9] hover:underline"
            >
              {t('fullLibrary')}
            </Link>
          </div>

          <div className="glass-panel rounded-2xl p-5 space-y-4">
            {timelineEvents.length > 0 ? (
              <div className="relative space-y-4 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-[#6955E8]/18 dark:before:bg-[#C4B5FD]/18">
                {timelineEvents.map((ev) => (
                  <Link
                    key={ev.id}
                    to={ev.to}
                    className="relative flex items-start gap-3 group"
                  >
                    <span className="relative z-10 w-8 h-8 rounded-full bg-[#F4F1FF] dark:bg-[#1C2244] border border-[#6955E8]/25 dark:border-[#C4B5FD]/25 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      {ev.type === 'project' ? (
                        <Folder className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#67E8F9]" />
                      ) : (
                        <Clock className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#C4B5FD]" />
                      )}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-xs font-semibold text-[#11152B] dark:text-white truncate group-hover:text-[#6955E8] dark:group-hover:text-[#67E8F9] transition-colors">
                        {ev.title}
                      </p>
                      <p className="text-[10px] text-[#76709C] dark:text-[#8B8FB8] mt-0.5 capitalize">
                        {ev.type} · {formatDate(ev.date, language)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-[#76709C] dark:text-[#C7C4E2]">
                {t('noCreationsDesc')}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── 6. NEED SOME INSPIRATION? (PROMPT STARTERS) ─── */}
      <section className="space-y-4">
        <div>
          <h3 className="text-sm sm:text-base font-extrabold text-[#11152B] dark:text-white font-display">
            {t('inspirationTitle')}
          </h3>
          <p className="text-xs text-[#76709C] dark:text-[#C7C4E2]">
            {t('inspirationSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {inspirationItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => handleSelectInspiration(item.prompt, item.mode)}
                className="text-left p-4 rounded-2xl glass-panel hover:border-[#6955E8]/40 hover:-translate-y-0.5 transition-all flex items-start gap-3.5 group"
              >
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#11152B] dark:text-white group-hover:text-[#6955E8] dark:group-hover:text-[#67E8F9] transition-colors">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#76709C] dark:text-[#C7C4E2] line-clamp-2 mt-0.5 leading-relaxed">
                    {item.prompt}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
