import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText,
  Heading,
  Image as ImageIcon,
  Layers,
  ArrowRight,
  Sparkles,
  Wand2,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { IllustrationFrame } from '../components/common/IllustrationFrame';
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  FloatingElement,
  TiltCard,
  AmbientParticles,
} from '../components/common/MotionPrimitives';
import { StorytellingSections } from '../components/home/StorytellingSections';
import { WorkflowTimeline } from '../components/home/WorkflowTimeline';
import { HeroProductPreview } from '../components/home/HeroProductPreview';
import { useAuth } from '../context/AuthContext';

const FEATURE_TOOLS = [
  {
    title: 'AI Article Generator',
    desc: 'Transform any rough idea into a well-structured, publication-ready article with clean Markdown formatting and tone control.',
    to: '/article',
    cta: 'Explore Tool',
    icon: FileText,
    slot: 'featureArticle',
    gradient: 'from-[#6D5AE6] to-[#312E81]',
    accentText: 'text-[#6D5AE6] dark:text-[#C4B5FD]',
    glowBg: 'from-[#6D5AE6]/14 via-[#E0E7FF]/30 to-transparent dark:from-[#6D5AE6]/20 dark:via-transparent',
    variant: 'desk',
  },
  {
    title: 'Blog Title Generator',
    desc: 'Spark high-converting headline ideas and creative editorial hooks tailored to your niche, audience, and preferred style.',
    to: '/titles',
    cta: 'Explore Tool',
    icon: Heading,
    slot: null,
    gradient: 'from-[#A78BFA] to-[#F5D0FE]',
    accentText: 'text-[#5B46D9] dark:text-[#F5D0FE]',
    glowBg: 'from-[#F5D0FE]/30 via-[#A78BFA]/12 to-transparent dark:from-[#F5D0FE]/14 dark:via-transparent',
    variant: 'horizon',
  },
  {
    title: 'AI Image Generator',
    desc: 'Turn vivid text prompts into cohesive visual artwork across curated styles like Anime, Cinematic, Realistic, and 3D.',
    to: '/image',
    cta: 'Explore Tool',
    icon: ImageIcon,
    slot: 'featureImage',
    gradient: 'from-[#67E8F9] to-[#6D5AE6]',
    accentText: 'text-[#312E81] dark:text-[#67E8F9]',
    glowBg: 'from-[#67E8F9]/22 via-[#6D5AE6]/10 to-transparent dark:from-[#67E8F9]/14 dark:via-transparent',
    variant: 'gallery',
  },
  {
    title: 'Background Remover',
    desc: 'Cleanly isolate foreground subjects and download transparent PNG cutouts ready for covers, thumbnails, and design layouts.',
    to: '/background-remover',
    cta: 'Explore Tool',
    icon: Layers,
    slot: 'featureBgRemover',
    gradient: 'from-[#312E81] to-[#A78BFA]',
    accentText: 'text-[#312E81] dark:text-[#A78BFA]',
    glowBg: 'from-[#C4B5FD]/26 via-[#E0E7FF]/18 to-transparent dark:from-[#A78BFA]/18 dark:via-transparent',
    variant: 'desk',
  },
];

export const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative overflow-x-clip hero-glow-bg">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative pt-10 sm:pt-16 lg:pt-20 pb-16 sm:pb-24">
        <AmbientParticles count={16} />

        {/* Soft ambient glowing orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#A78BFA]/28 dark:bg-[#6D5AE6]/26 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -right-24 w-[26rem] h-[26rem] rounded-full bg-[#67E8F9]/26 dark:bg-[#67E8F9]/14 blur-[120px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          {/* Headline Stack */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D5AE6] dark:text-[#C4B5FD] shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#6D5AE6] dark:text-[#67E8F9]" />
              <span>AI Creative Workspace</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.35rem] font-extrabold tracking-tight text-[#11152B] dark:text-white leading-[1.06]"
            >
              Your Imagination.{' '}
              <span className="cf-gradient-text">Powered by AI.</span>{' '}
              Brought to Life.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#433D6B] dark:text-[#C7C4E2] max-w-2xl mx-auto leading-relaxed"
            >
              From your first idea to stunning content and visuals, CreateForge AI brings everything
              you need to create, design, and publish in one intelligent workspace.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2"
            >
              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="w-full sm:w-auto"
              >
                <Button size="lg" icon={ArrowRight} className="w-full sm:w-auto">
                  {isAuthenticated ? 'Open Workspace' : 'Start Creating Free'}
                </Button>
              </Link>
              <a href="#tools" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" icon={Compass} iconPosition="left" className="w-full sm:w-auto">
                  Explore AI Tools
                </Button>
              </a>
            </motion.div>
          </div>

          {/* Centerpiece Illustrated Canvas + Floating AI Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-5xl mx-auto"
          >
            <IllustrationFrame
              slot="hero"
              variant="horizon"
              priority
              className="border-[#6D5AE6]/25 dark:border-[#A78BFA]/30"
            />

            {/* Floating Feature Card — Top Left */}
            <FloatingElement
              amplitude={10}
              duration={6.5}
              className="hidden md:block absolute -top-6 -left-8 lg:-left-12 z-20"
            >
              <div className="glass-panel rounded-2xl p-3.5 flex items-center gap-3 shadow-glow-violet">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6D5AE6] to-[#312E81] text-white flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-[#11152B] dark:text-white leading-none">
                    Article Generator
                  </p>
                  <p className="text-[10px] text-[#76709C] dark:text-[#C7C4E2] mt-1">
                    Structured Markdown drafts
                  </p>
                </div>
              </div>
            </FloatingElement>

            {/* Floating Feature Card — Top Right */}
            <FloatingElement
              amplitude={11}
              duration={7.4}
              delay={0.8}
              className="hidden md:block absolute top-8 -right-6 lg:-right-12 z-20"
            >
              <div className="glass-panel rounded-2xl p-3.5 flex items-center gap-3 shadow-glow-cyan">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#67E8F9] to-[#6D5AE6] text-white flex items-center justify-center">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-[#11152B] dark:text-white leading-none">
                    AI Image Studio
                  </p>
                  <p className="text-[10px] text-[#76709C] dark:text-[#C7C4E2] mt-1">
                    Anime, Cinematic & more
                  </p>
                </div>
              </div>
            </FloatingElement>

            {/* Floating Feature Card — Bottom Left */}
            <FloatingElement
              amplitude={9}
              duration={8}
              delay={1.3}
              className="hidden md:block absolute -bottom-6 left-6 lg:left-10 z-20"
            >
              <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-2.5 shadow-glow-pink">
                <Wand2 className="w-4 h-4 text-[#6D5AE6] dark:text-[#F5D0FE]" />
                <span className="text-xs font-semibold text-[#11152B] dark:text-white">
                  Instant Title Ideation
                </span>
              </div>
            </FloatingElement>

            {/* Floating Feature Card — Bottom Right */}
            <FloatingElement
              amplitude={8}
              duration={6.9}
              delay={0.4}
              className="hidden md:block absolute -bottom-5 right-6 lg:right-12 z-20"
            >
              <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#312E81] dark:text-[#67E8F9]" />
                <span className="text-xs font-semibold text-[#11152B] dark:text-white">
                  Clean PNG Cutouts
                </span>
              </div>
            </FloatingElement>
          </motion.div>
        </div>
      </section>

      {/* ─── 2. SCROLL-BASED STORYTELLING (SECTIONS A–E) ─── */}
      <StorytellingSections />

      {/* ─── 3. AI FEATURES SHOWCASE (#tools) ─── */}
      <section id="tools" className="relative py-20 sm:py-28 scroll-mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/55 to-transparent dark:via-[#171D3B]/55"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D5AE6] dark:text-[#C4B5FD]">
                <Sparkles className="w-3.5 h-3.5" />
                Core AI Suite
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#11152B] dark:text-white leading-[1.12]">
                Four Powerful Tools.{' '}
                <span className="cf-gradient-text">Endless Creations.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2]">
                Every tool connects straight into your existing CreateForge AI workspace.
              </p>
            </Reveal>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURE_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <StaggerItem key={tool.title}>
                  <TiltCard intensity={4} className="h-full">
                    <div
                      className={`cf-glow-border relative h-full overflow-hidden rounded-3xl glass-panel p-6 sm:p-7 flex flex-col justify-between gap-6 bg-gradient-to-br ${tool.glowBg} group`}
                    >
                      <div className="space-y-5">
                        {/* Top Header */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.gradient} text-white flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(109,90,230,0.55)] shrink-0`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#11152B] dark:text-white leading-tight">
                              {tool.title}
                            </h3>
                          </div>
                        </div>

                        {/* Optional Replaceable Illustration Preview */}
                        {tool.slot ? (
                          <IllustrationFrame
                            slot={tool.slot}
                            variant={tool.variant}
                            compact
                            aspectClass="aspect-[16/9]"
                            className="rounded-2xl"
                          />
                        ) : (
                          <div className="relative aspect-[16/9] rounded-2xl border border-[#6D5AE6]/15 dark:border-[#A78BFA]/20 bg-gradient-to-br from-[#F5F3FF] via-[#F5D0FE]/45 to-[#E0E7FF]/70 dark:from-[#161B36] dark:via-[#312E81]/40 dark:to-[#1C2244] p-5 flex flex-col justify-center gap-2.5 overflow-hidden">
                            {[
                              'The Quiet Craft of Memorable Digital Storytelling',
                              '7 Headline Patterns That Invite Curious Readers',
                              'How Visual Worlds Elevate Every Written Idea',
                            ].map((headline, idx) => (
                              <div
                                key={headline}
                                className="glass-chip rounded-xl px-3.5 py-2 flex items-center justify-between gap-2 text-xs text-[#11152B] dark:text-[#F5F3FF]"
                              >
                                <span className="font-medium truncate">{headline}</span>
                                <span className="text-[10px] font-mono text-[#6D5AE6] dark:text-[#67E8F9] shrink-0">
                                  0{idx + 1}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <p className="text-sm text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                          {tool.desc}
                        </p>
                      </div>

                      <div className="pt-1 flex items-center justify-between border-t border-[#6D5AE6]/10 dark:border-[#A78BFA]/15">
                        <Link
                          to={tool.to}
                          className={`inline-flex items-center gap-2 text-sm font-bold ${tool.accentText} pt-4 group-hover:gap-3 transition-all`}
                        >
                          <span>{tool.cta}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                        <span className="pt-4 inline-flex items-center gap-1 text-[11px] font-medium text-[#76709C] dark:text-[#8B8FB8]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          Ready
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ─── 4. HOW IT WORKS TIMELINE ─── */}
      <WorkflowTimeline />

      {/* ─── 5. HONEST PRODUCT SHOWCASE (NO FAKE TESTIMONIALS) ─── */}
      <section className="relative py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D5AE6] dark:text-[#67E8F9]">
                Inside the Studio
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#11152B] dark:text-white">
                See Your Creative Flow in Action
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm text-[#433D6B] dark:text-[#C7C4E2]">
                Explore how ideas move seamlessly across writing, headlines, visual generation, and cutouts.
              </p>
            </Reveal>
          </div>

          <Reveal scale={0.97}>
            <div className="glass-panel rounded-3xl p-2 sm:p-4">
              <HeroProductPreview />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── 6. FINAL CONVERSION CTA ─── */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Reveal scale={0.96}>
            <div className="relative overflow-hidden rounded-[2rem] p-10 sm:p-14 lg:p-16 text-center bg-gradient-to-br from-[#11152B] via-[#312E81] to-[#6D5AE6] text-white shadow-[0_28px_72px_-20px_rgba(49,46,129,0.65)] border border-[#A78BFA]/30">
              <AmbientParticles count={12} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#67E8F9]/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F5D0FE]/28 blur-3xl"
              />

              <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5D0FE]">
                  <Sparkles className="w-3.5 h-3.5 text-[#67E8F9]" />
                  <span>Begin Your Story</span>
                </div>

                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                  Your Next Big Idea Deserves to Be Created.
                </h2>

                <p className="text-sm sm:text-base text-[#E0E7FF]/90 leading-relaxed max-w-lg mx-auto">
                  Start creating smarter, faster, and more beautifully with CreateForge AI.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                  <Link
                    to={isAuthenticated ? '/dashboard' : '/register'}
                    className="w-full sm:w-auto"
                  >
                    <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-2xl bg-white text-[#312E81] font-bold text-sm sm:text-base shadow-xl hover:bg-[#F5F3FF] hover:scale-[1.02] active:scale-[0.98] transition-all">
                      <span>{isAuthenticated ? 'Go to Workspace' : 'Start Creating Free'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                  <a
                    href="#tools"
                    className="w-full sm:w-auto inline-flex items-center justify-center h-12 px-6 rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md text-white font-semibold text-sm hover:bg-white/18 transition-all"
                  >
                    Explore AI Tools
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
