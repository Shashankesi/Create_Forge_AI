import React, { useState, useEffect } from 'react';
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
  Activity,
  X,
  Wand2,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { AmbientParticles, FloatingElement } from '../components/common/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import { useProject } from '../context/ProjectContext';
import { historyService } from '../services/historyService';
import { projectService } from '../services/projectService';

const ROTATING_PLACEHOLDERS = [
  'Turn this product launch note into an engaging article, hero image, and social pack...',
  'Generate 10 high-converting blog titles about calm digital design...',
  'Paint a cinematic, Ghibli-inspired sunlit studio overlooking pastel clouds...',
  'Draft an SEO-ready guide and LinkedIn thread from my attached document...',
];

/**
 * Smooth GPU-friendly animated counter for real backend statistics.
 */
const AnimatedCounter = ({ value = 0 }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    if (target === 0) {
      setDisplay(0);
      return;
    }
    const duration = 650;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <span>{display.toLocaleString()}</span>;
};

export const DashboardPage = () => {
  const { user } = useAuth();
  const { activeProject, setActiveProject } = useProject();
  const navigate = useNavigate();

  const [promptInput, setPromptInput] = useState('');
  const [selectedWorkflow, setSelectedWorkflow] = useState('article');
  const [uploadedSourceName, setUploadedSourceName] = useState('');
  const [attachedText, setAttachedText] = useState('');
  const [history, setHistory] = useState([]);
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % ROTATING_PLACEHOLDERS.length);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [historyRes, statsRes, projectsRes] = await Promise.all([
          historyService.getHistory({ limit: 6 }).catch(() => null),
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

    loadDashboardData();
  }, [activeProject]);

  // Intelligent intent analyzer for Universal Creation Engine
  useEffect(() => {
    const text = promptInput.toLowerCase();
    if (!text.trim()) {
      setSelectedWorkflow('article');
      return;
    }
    if (
      text.includes('image') ||
      text.includes('photo') ||
      text.includes('picture') ||
      text.includes('visual') ||
      text.includes('banner') ||
      text.includes('cover')
    ) {
      setSelectedWorkflow('image');
    } else if (
      text.includes('title') ||
      text.includes('headline') ||
      text.includes('hook') ||
      text.includes('names')
    ) {
      setSelectedWorkflow('titles');
    } else if (
      text.includes('social') ||
      text.includes('linkedin') ||
      text.includes('tweet') ||
      text.includes('twitter') ||
      text.includes('instagram') ||
      text.includes('thread')
    ) {
      setSelectedWorkflow('social');
    } else if (text.includes('seo') || text.includes('keyword') || text.includes('meta')) {
      setSelectedWorkflow('seo');
    } else {
      setSelectedWorkflow('article');
    }
  }, [promptInput]);

  const handleCreateFromAnything = (e) => {
    e?.preventDefault();
    const prompt = promptInput.trim();
    if (!prompt && !attachedText) return;

    const navPayload = {
      initialTopic: prompt || uploadedSourceName || 'Creative Asset',
      attachedText: attachedText || '',
      sourceName: uploadedSourceName || '',
    };

    if (selectedWorkflow === 'article') {
      navigate('/article', { state: { ...navPayload, initialContent: attachedText } });
    } else if (selectedWorkflow === 'titles') {
      navigate('/titles', { state: { ...navPayload, articleText: attachedText } });
    } else if (selectedWorkflow === 'image') {
      navigate('/image', { state: { initialPrompt: prompt } });
    } else if (selectedWorkflow === 'social') {
      navigate('/social-pack', { state: { ...navPayload, articleText: attachedText } });
    } else if (selectedWorkflow === 'seo') {
      navigate('/seo-studio', { state: { initialText: attachedText || prompt } });
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const formattedDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const firstName = user?.name?.trim()?.split(' ')[0] || 'Creator';

  // Only show statistics backed by actual API data
  const statCards = stats
    ? [
        {
          label: 'Total Projects',
          value: stats.projects ?? projects.length,
          icon: Folder,
          accent: 'from-[#6955E8] to-[#27205C]',
          textColor: 'text-[#6955E8] dark:text-[#C4B5FD]',
        },
        {
          label: 'Content Generated',
          value:
            (stats.articles || 0) + (stats.titles || 0) + (stats.social || 0),
          icon: FileText,
          accent: 'from-[#8B5CF6] to-[#F5D0FE]',
          textColor: 'text-[#27205C] dark:text-[#F5D0FE]',
        },
        {
          label: 'Images Created',
          value: stats.images || 0,
          icon: ImageIcon,
          accent: 'from-[#67E8F9] to-[#6955E8]',
          textColor: 'text-[#27205C] dark:text-[#67E8F9]',
        },
        {
          label: 'Recent Activity',
          value: history.length,
          icon: Activity,
          accent: 'from-[#27205C] to-[#8B5CF6]',
          textColor: 'text-[#6955E8] dark:text-[#C4B5FD]',
        },
      ]
    : [];

  const quickCreateTools = [
    {
      id: 'article',
      name: 'Article Generator',
      desc: 'Structured blog posts, guides, and publication-ready Markdown drafts.',
      icon: BookOpen,
      path: '/article',
      badge: 'Write',
      gradient: 'from-[#6955E8] to-[#27205C]',
      tint: 'from-[#6955E8]/10 to-transparent',
    },
    {
      id: 'titles',
      name: 'Blog Title Generator',
      desc: 'High-converting headline ideas, editorial hooks, and CTR angles.',
      icon: Heading,
      path: '/titles',
      badge: 'Ideate',
      gradient: 'from-[#8B5CF6] to-[#F5D0FE]',
      tint: 'from-[#F5D0FE]/20 to-transparent dark:from-[#8B5CF6]/14',
    },
    {
      id: 'image',
      name: 'Image Generator',
      desc: 'Atmospheric visuals, editorial covers, and curated artistic styles.',
      icon: ImageIcon,
      path: '/image',
      badge: 'Visualize',
      gradient: 'from-[#67E8F9] to-[#6955E8]',
      tint: 'from-[#67E8F9]/16 to-transparent',
    },
    {
      id: 'social',
      name: 'Social Content',
      desc: 'Tailored LinkedIn posts, X threads, Instagram carousels, and scripts.',
      icon: Share2,
      path: '/social-pack',
      badge: 'Publish',
      gradient: 'from-[#A78BFA] to-[#6955E8]',
      tint: 'from-[#C4B5FD]/18 to-transparent',
    },
    {
      id: 'seo',
      name: 'SEO Studio',
      desc: 'Keyword coverage insights, search metadata, and structure tuning.',
      icon: Globe,
      path: '/seo-studio',
      badge: 'Optimize',
      gradient: 'from-[#27205C] to-[#67E8F9]',
      tint: 'from-[#DCE5FF]/35 to-transparent dark:from-[#27205C]/30',
    },
    {
      id: 'background',
      name: 'Background Remover',
      desc: 'Isolate foreground subjects and export crisp transparent PNG cutouts.',
      icon: Layers,
      path: '/background-remover',
      badge: 'Refine',
      gradient: 'from-[#6955E8] to-[#8B5CF6]',
      tint: 'from-[#6955E8]/12 to-transparent',
    },
  ];

  const workflowOptions = [
    { id: 'article', label: 'Article', icon: BookOpen },
    { id: 'titles', label: 'Blog Titles', icon: Heading },
    { id: 'image', label: 'Hero Image', icon: ImageIcon },
    { id: 'social', label: 'Social Posts', icon: Share2 },
    { id: 'seo', label: 'SEO', icon: Globe },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* ─── 1. COMPACT ANIMATED WELCOME SECTION ─── */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl glass-panel px-6 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#C4B5FD]/30 dark:bg-[#6955E8]/22 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 w-48 h-48 rounded-full bg-[#67E8F9]/22 dark:bg-[#67E8F9]/12 blur-3xl"
        />

        {/* Small floating creative icon */}
        <FloatingElement
          amplitude={6}
          duration={6}
          className="hidden lg:flex absolute right-48 top-4 w-8 h-8 rounded-xl bg-white/75 dark:bg-[#1C2244]/80 border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 items-center justify-center text-[#6955E8] dark:text-[#67E8F9] shadow-xs"
        >
          <Sparkles className="w-4 h-4" />
        </FloatingElement>

        <div className="relative z-10 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#6955E8] dark:text-[#C4B5FD]">
            <CalendarDays className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#11152B] dark:text-white tracking-tight">
            {getGreeting()},{' '}
            <span className="cf-gradient-text">{firstName}</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#433D6B] dark:text-[#C7C4E2]">
            Your creative workspace is ready. What will you bring to life today?
          </p>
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
              <span className="truncate max-w-[160px]">{activeProject.name}</span>
            </button>
          )}
          <Link to="/projects">
            <Button variant="outline" size="sm" icon={Plus} iconPosition="left">
              New Project
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* ─── 2. UNIVERSAL CREATION ENGINE ─── */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[1.75rem] p-[1px] bg-gradient-to-br from-[#6955E8]/70 via-[#C4B5FD]/45 to-[#67E8F9]/60 shadow-[0_24px_60px_-20px_rgba(39,32,92,0.55)]"
      >
        <div className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-gradient-to-br from-[#11152B] via-[#27205C] to-[#3B2A8F] text-white p-6 sm:p-8 lg:p-9">
          <AmbientParticles count={12} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full bg-[#67E8F9]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 w-72 h-72 rounded-full bg-[#F5D0FE]/18 blur-3xl"
          />

          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-[11px] font-bold uppercase tracking-[0.16em] text-[#C4B5FD] border border-white/15">
                <Wand2 className="w-3.5 h-3.5 text-[#67E8F9]" />
                <span>Universal Creation Engine</span>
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
                    aria-label="Remove attachment"
                    className="ml-0.5 hover:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Your next creation starts here.
              </h2>
              <p className="text-xs sm:text-sm text-[#DCE5FF]/85 max-w-2xl">
                Describe your idea and let AI help turn it into something extraordinary.
              </p>
            </div>

            <form onSubmit={handleCreateFromAnything} className="space-y-4">
              {/* Glass Input Surface */}
              <div className="relative bg-white/[0.08] backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-white/20 focus-within:border-[#67E8F9]/60 focus-within:shadow-[0_0_28px_-6px_rgba(103,232,249,0.35)] transition-all">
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
                          {ROTATING_PLACEHOLDERS[placeholderIdx]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  )}
                  <textarea
                    rows={3}
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    aria-label="Describe what you want to create"
                    className="relative z-10 w-full px-1 py-0.5 bg-transparent text-white focus:outline-none text-sm sm:text-base resize-none custom-scrollbar leading-relaxed"
                  />
                </div>

                {/* Attachments & Submit Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/12 mt-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F4F1FF] text-xs font-medium transition-colors border border-white/12">
                      <FileText className="w-3.5 h-3.5 text-[#C4B5FD]" />
                      <span>Document / PDF</span>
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
                              setPromptInput(
                                `Turn "${file.name}" into a comprehensive article and social campaign`
                              );
                            }
                          }
                        }}
                      />
                    </label>

                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F4F1FF] text-xs font-medium transition-colors border border-white/12">
                      <ImageIcon className="w-3.5 h-3.5 text-[#67E8F9]" />
                      <span>Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setUploadedSourceName(file.name);
                            setSelectedWorkflow('image');
                            if (!promptInput) {
                              setPromptInput(
                                `Generate a cinematic hero image inspired by "${file.name}"`
                              );
                            }
                          }
                        }}
                      />
                    </label>

                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[#F4F1FF] text-xs font-medium transition-colors border border-white/12">
                      <Mic className="w-3.5 h-3.5 text-[#F5D0FE]" />
                      <span>Audio</span>
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setUploadedSourceName(file.name);
                            if (!promptInput) {
                              setPromptInput(
                                `Extract key ideas from audio "${file.name}" and create an article`
                              );
                            }
                          }
                        }}
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={!promptInput.trim() && !attachedText}
                    className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-xl bg-gradient-to-r from-[#6955E8] via-[#8B5CF6] to-[#67E8F9] text-white text-sm font-bold shadow-[0_10px_28px_-8px_rgba(105,85,232,0.85)] hover:opacity-95 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-45 disabled:hover:scale-100 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Create</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* AI UNDERSTOOD Live Preview Card */}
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
                          AI Understood Intent
                        </span>
                        <span className="text-[#DCE5FF]/75 capitalize tracking-normal font-medium">
                          Ready to seed studio
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                        <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                          <span className="block text-[10px] text-[#C4B5FD]/75">Detected Topic</span>
                          <span className="font-semibold text-white truncate block mt-0.5">
                            {promptInput
                              .replace(/turn|create|write|generate|article|about|for|image|social/gi, '')
                              .trim() || promptInput}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                          <span className="block text-[10px] text-[#C4B5FD]/75">Audience</span>
                          <span className="font-semibold text-[#DCE5FF] truncate block mt-0.5">
                            {promptInput.toLowerCase().includes('developer')
                              ? 'Developers'
                              : promptInput.toLowerCase().includes('founder')
                              ? 'Founders / Executives'
                              : 'General Creators'}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                          <span className="block text-[10px] text-[#C4B5FD]/75">Intent</span>
                          <span className="font-semibold text-[#F5D0FE] truncate block mt-0.5">
                            {selectedWorkflow === 'image'
                              ? 'Visual Creation'
                              : selectedWorkflow === 'titles'
                              ? 'Headline Ideation'
                              : selectedWorkflow === 'social'
                              ? 'Multi-Channel'
                              : selectedWorkflow === 'seo'
                              ? 'SEO Optimization'
                              : 'In-Depth Draft'}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                          <span className="block text-[10px] text-[#C4B5FD]/75">Output</span>
                          <span className="font-semibold text-[#67E8F9] uppercase truncate block mt-0.5">
                            {selectedWorkflow}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Recommended Output Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="text-xs font-medium text-[#DCE5FF]/80 mr-1">
                  Recommended Output:
                </span>
                {workflowOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = selectedWorkflow === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedWorkflow(opt.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                        isSelected
                          ? 'bg-white text-[#27205C] border-white shadow-md scale-[1.03]'
                          : 'bg-white/10 hover:bg-white/20 text-[#F4F1FF] border-white/15'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </form>
          </div>
        </div>
      </motion.section>

      {/* ─── 3. REAL-DATA STATISTICS CARDS ─── */}
      {!loading && statCards.length > 0 && (
        <section aria-label="Workspace statistics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 + idx * 0.06 }}
                className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-3 hover:-translate-y-0.5 transition-transform"
              >
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold text-[#76709C] dark:text-[#C7C4E2]">
                    {stat.label}
                  </span>
                  <p className={`font-display text-2xl sm:text-3xl font-extrabold mt-1 ${stat.textColor}`}>
                    <AnimatedCounter value={stat.value} />
                  </p>
                </div>
                <div
                  className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${stat.accent} text-white flex items-center justify-center shadow-[0_8px_20px_-8px_rgba(105,85,232,0.55)] shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </motion.div>
            );
          })}
        </section>
      )}

      {/* ─── 4. QUICK CREATE GRID (ALL 6 EXISTING TOOLS) ─── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-[#27205C] dark:text-[#C4B5FD] uppercase tracking-[0.16em]">
            Quick Create
          </h3>
          <span className="text-[11px] text-[#76709C] dark:text-[#8B8FB8]">
            6 Connected Studios
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickCreateTools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 + idx * 0.05 }}
              >
                <Link
                  to={tool.path}
                  className={`cf-glow-border group relative h-full flex flex-col justify-between p-5 rounded-2xl glass-panel bg-gradient-to-br ${tool.tint} hover:-translate-y-1 transition-all duration-300`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${tool.gradient} text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(105,85,232,0.55)] group-hover:scale-105 transition-transform`}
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
                    <span>Open Tool</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── 5. RECENT PROJECTS & RECENT ACTIVITY ─── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Projects (5 cols) */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#27205C] dark:text-[#C4B5FD] uppercase tracking-[0.16em]">
              Recent Projects
            </h3>
            <Link
              to="/projects"
              className="text-xs font-semibold text-[#6955E8] dark:text-[#67E8F9] hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="space-y-2.5">
            {projects.length > 0 ? (
              projects.slice(0, 4).map((p) => {
                const isCurrent = (activeProject?._id || activeProject?.id) === (p._id || p.id);
                return (
                  <div
                    key={p._id || p.id}
                    onClick={() => setActiveProject(p)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#6955E8]/12 to-[#DCE5FF]/40 dark:from-[#6955E8]/28 dark:to-[#27205C]/60 border-[#6955E8]/40 dark:border-[#C4B5FD]/40 shadow-sm'
                        : 'glass-panel hover:border-[#6955E8]/35'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white/30"
                        style={{
                          backgroundColor: `${p.color || '#6955E8'}22`,
                          color: p.color || '#6955E8',
                        }}
                      >
                        <Folder className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <h5 className="text-xs font-bold text-[#11152B] dark:text-white truncate">
                          {p.name}
                        </h5>
                        <p className="text-[11px] text-[#76709C] dark:text-[#C7C4E2] truncate mt-0.5">
                          {p.items?.length || 0} assets ·{' '}
                          {new Date(p.updatedAt || p.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    {isCurrent ? (
                      <span className="text-[10px] font-bold text-white bg-gradient-to-r from-[#6955E8] to-[#27205C] px-2.5 py-1 rounded-full shrink-0">
                        Active
                      </span>
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-[#76709C] shrink-0" />
                    )}
                  </div>
                );
              })
            ) : (
              <div className="glass-panel rounded-2xl">
                <EmptyState
                  icon={Folder}
                  title="No projects yet"
                  description="Group related articles, headlines, images, and cutouts inside a project."
                  actionLabel="Create Project"
                  onAction={() => navigate('/projects')}
                />
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity / Creations (7 cols) */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#27205C] dark:text-[#C4B5FD] uppercase tracking-[0.16em]">
              Recent Activity
            </h3>
            <Link
              to="/history"
              className="text-xs font-semibold text-[#6955E8] dark:text-[#67E8F9] hover:underline"
            >
              Full Library →
            </Link>
          </div>

          <div className="space-y-2.5">
            {history.length > 0 ? (
              history.map((item) => {
                const toolName =
                  item.tool === 'article'
                    ? 'Article'
                    : item.tool === 'image'
                    ? 'Image'
                    : item.tool === 'title'
                    ? 'Blog Title'
                    : item.tool === 'social'
                    ? 'Social Pack'
                    : item.tool;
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
                return (
                  <div
                    key={item._id || item.id}
                    className="p-4 rounded-2xl glass-panel flex items-center justify-between gap-4 hover:border-[#6955E8]/35 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#F4F1FF] dark:bg-[#27205C]/65 border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 flex items-center justify-center shrink-0">
                        {item.tool === 'article' && (
                          <BookOpen className="w-4 h-4 text-[#6955E8] dark:text-[#C4B5FD]" />
                        )}
                        {item.tool === 'image' && (
                          <ImageIcon className="w-4 h-4 text-[#0891B2] dark:text-[#67E8F9]" />
                        )}
                        {item.tool === 'title' && (
                          <Heading className="w-4 h-4 text-[#8B5CF6] dark:text-[#F5D0FE]" />
                        )}
                        {item.tool === 'social' && (
                          <Share2 className="w-4 h-4 text-[#6955E8] dark:text-[#C4B5FD]" />
                        )}
                        {!['article', 'image', 'title', 'social'].includes(item.tool) && (
                          <FileText className="w-4 h-4 text-[#6955E8] dark:text-[#C4B5FD]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6955E8] dark:text-[#67E8F9]">
                            {toolName}
                          </span>
                          <span className="text-[10px] text-[#76709C] dark:text-[#8B8FB8]">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#11152B] dark:text-[#F4F1FF] truncate mt-0.5">
                          {promptSnippet}
                        </p>
                      </div>
                    </div>

                    <Link
                      to={targetRoute}
                      state={
                        item.tool === 'image'
                          ? { initialPrompt: promptSnippet }
                          : { initialTopic: promptSnippet }
                      }
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#F4F1FF] dark:bg-[#1C2244] text-[#27205C] dark:text-[#C4B5FD] hover:bg-[#6955E8] hover:text-white dark:hover:bg-[#6955E8] dark:hover:text-white transition-all shrink-0"
                    >
                      Open
                    </Link>
                  </div>
                );
              })
            ) : (
              <div className="glass-panel rounded-2xl">
                <EmptyState
                  icon={Compass}
                  title="No creations yet"
                  description="Start a prompt in the Universal Creation Engine above or launch any AI tool."
                  actionLabel="Start Creating"
                  onAction={() => navigate('/article')}
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
