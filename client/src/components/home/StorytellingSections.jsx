import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  FileText,
  Heading,
  Image as ImageIcon,
  Layers,
  Cloud,
  Star,
  Wand2,
  CheckCircle2,
  ArrowRight,
  Compass,
  FolderKanban,
  Globe,
  Share2,
} from 'lucide-react';
import {
  Reveal,
  ParallaxLayer,
  FloatingElement,
  AmbientParticles,
  StaggerContainer,
  StaggerItem,
} from '../common/MotionPrimitives';
import { IllustrationFrame } from '../common/IllustrationFrame';
import { BeforeAfterSlider } from './BeforeAfterSlider';

const VISUAL_STYLES = [
  { name: 'Anime', gradient: 'from-[#A78BFA] via-[#F5D0FE] to-[#67E8F9]', note: 'Hand-painted warmth & pastel skies' },
  { name: 'Cinematic', gradient: 'from-[#11152B] via-[#312E81] to-[#6D5AE6]', note: 'Dramatic volumetric lighting & depth' },
  { name: 'Realistic', gradient: 'from-[#312E81] via-[#6D5AE6] to-[#E0E7FF]', note: 'Crisp studio photography & texture' },
  { name: '3D Render', gradient: 'from-[#6D5AE6] via-[#A78BFA] to-[#67E8F9]', note: 'Soft global illumination & glass forms' },
  { name: 'Minimal', gradient: 'from-[#E0E7FF] via-[#F5F3FF] to-[#F5D0FE]', note: 'Clean negative space & editorial calm' },
];

const ARTICLE_LINES = [
  '# Building Stories That Stay With Readers',
  'Great creative work begins with clarity, emotion, and intentional pacing...',
  '## 1. Shape the Opening Spark',
  'Pair a compelling headline angle with calm visual storytelling.',
];

export const StorytellingSections = () => {
  const [selectedStyle, setSelectedStyle] = useState(VISUAL_STYLES[0]);

  return (
    <div className="space-y-24 sm:space-y-32 lg:space-y-40">
      {/* ─── SECTION A: IMAGINE ─── */}
      <section className="relative py-12 sm:py-16 overflow-x-clip">
        {/* Dreamy ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-[#C4B5FD]/30 dark:bg-[#6D5AE6]/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#67E8F9]/25 dark:bg-[#67E8F9]/12 blur-[100px]"
        />
        <AmbientParticles count={10} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Text Side */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D5AE6] dark:text-[#C4B5FD]">
                <Cloud className="w-3.5 h-3.5" />
                Chapter 01 · Imagine
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#11152B] dark:text-white leading-[1.12]">
                Every Great Creation Starts With an{' '}
                <span className="cf-gradient-text">Idea.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                Step into a calm, sunlit creative space where rough sparks become vivid concepts.
                Capture prompts, explore narrative moods, and let intelligent tools shape the horizon
                without getting in your way.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {['Sunlit clarity', 'Guided prompts', 'Creative momentum'].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/80 dark:bg-[#171D3B]/80 border border-[#6D5AE6]/15 dark:border-[#A78BFA]/20 text-[#312E81] dark:text-[#E0E7FF]"
                  >
                    <Star className="w-3 h-3 text-[#6D5AE6] dark:text-[#67E8F9]" />
                    {chip}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Illustration Side with Parallax & Floating Clouds */}
          <div className="lg:col-span-7 relative">
            <ParallaxLayer offset={24}>
              <Reveal scale={0.96}>
                <IllustrationFrame slot="imagine" variant="horizon" />
              </Reveal>
            </ParallaxLayer>

            <FloatingElement
              amplitude={10}
              duration={7}
              className="hidden sm:block absolute -top-5 -left-6 z-20"
            >
              <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#A78BFA] to-[#F5D0FE] flex items-center justify-center text-[#312E81]">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div className="text-left">
                  <p className="text-[11px] font-bold text-[#11152B] dark:text-white leading-none">
                    Idea Spark
                  </p>
                  <p className="text-[10px] text-[#76709C] dark:text-[#C7C4E2] mt-0.5">
                    Ready to explore
                  </p>
                </div>
              </div>
            </FloatingElement>

            <FloatingElement
              amplitude={12}
              duration={8.5}
              delay={1.1}
              className="hidden sm:block absolute -bottom-5 -right-4 z-20"
            >
              <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-2">
                <Cloud className="w-4 h-4 text-[#6D5AE6] dark:text-[#67E8F9]" />
                <span className="text-xs font-semibold text-[#312E81] dark:text-[#E0E7FF]">
                  Soft pastel atmosphere
                </span>
              </div>
            </FloatingElement>
          </div>
        </div>
      </section>

      {/* ─── SECTION B: CREATE ─── */}
      <section className="relative py-12 sm:py-16 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 right-0 bg-gradient-to-b from-transparent via-[#E0E7FF]/45 to-transparent dark:via-[#312E81]/20"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Interactive Writing Showcase Left */}
          <div className="lg:col-span-7 order-2 lg:order-1 relative space-y-5">
            <Reveal scale={0.96}>
              <IllustrationFrame slot="create" variant="desk" />
            </Reveal>

            {/* Floating Interactive Article & Title Preview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:-mt-16 relative z-20 sm:px-4">
              {/* Article Draft Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="sm:col-span-7 glass-panel rounded-2xl p-4 space-y-2.5 text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6D5AE6] dark:text-[#C4B5FD]">
                    <FileText className="w-3.5 h-3.5" />
                    AI Article Preview
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E0E7FF] dark:bg-[#6D5AE6]/30 text-[#312E81] dark:text-[#E0E7FF]">
                    Markdown
                  </span>
                </div>
                <div className="space-y-1.5 font-mono text-[10px] sm:text-[11px] text-[#433D6B] dark:text-[#C7C4E2]">
                  {ARTICLE_LINES.map((line, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ delay: 0.15 + idx * 0.12, duration: 0.45 }}
                      className={idx === 0 ? 'font-bold text-[#11152B] dark:text-white' : 'truncate'}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>
              </motion.div>

              {/* Blog Titles Card */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="sm:col-span-5 glass-panel rounded-2xl p-4 space-y-2.5 text-left"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#312E81] dark:text-[#F5D0FE]">
                  <Heading className="w-3.5 h-3.5 text-[#6D5AE6] dark:text-[#F5D0FE]" />
                  Blog Title Angles
                </span>
                <div className="space-y-1.5 text-[11px] text-[#433D6B] dark:text-[#C7C4E2]">
                  {[
                    '10 Ways Calm Design Boosts Reader Focus',
                    'From Blank Page to Story in Five Minutes',
                    'A Visual Guide to Creative Momentum',
                  ].map((title, i) => (
                    <div
                      key={i}
                      className="px-2.5 py-1.5 rounded-lg bg-[#F5F3FF]/90 dark:bg-[#11152B]/65 border border-[#6D5AE6]/12 dark:border-[#A78BFA]/15 leading-snug"
                    >
                      {title}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Copy Side Right */}
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-5 text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D5AE6] dark:text-[#F5D0FE]">
                <FileText className="w-3.5 h-3.5" />
                Chapter 02 · Create
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#11152B] dark:text-white leading-[1.12]">
                Turn Your Thoughts Into Something{' '}
                <span className="cf-gradient-text">Extraordinary.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                Draft well-structured articles in clean Markdown and brainstorm magnetic blog
                titles tailored to your voice and audience — then send your headline straight into
                the article studio with one click.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="space-y-2.5 text-sm text-[#312E81] dark:text-[#E0E7FF]">
                {[
                  'Full-length structured articles with tone & depth control',
                  'Catchy editorial headline variations across categories',
                  'Seamless Title → Article → Cover Image workflow',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6D5AE6] dark:text-[#67E8F9] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/article"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#6D5AE6] dark:text-[#67E8F9] hover:gap-2.5 transition-all"
                >
                  <span>Try Article Generator</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-[#C4B5FD]">•</span>
                <Link
                  to="/titles"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#312E81] dark:text-[#C4B5FD] hover:gap-2.5 transition-all"
                >
                  <span>Explore Blog Titles</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── SECTION C: VISUALIZE ─── */}
      <section className="relative py-12 sm:py-16 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[48rem] h-[28rem] rounded-full bg-gradient-to-r from-[#6D5AE6]/15 via-[#F5D0FE]/20 to-[#67E8F9]/15 blur-[110px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D5AE6] dark:text-[#67E8F9]">
                <ImageIcon className="w-3.5 h-3.5" />
                Chapter 03 · Visualize
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#11152B] dark:text-white leading-[1.12]">
                Give Your Imagination a{' '}
                <span className="cf-gradient-text">Visual Identity.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                Paint atmospheric scenes, editorial covers, and custom aspect-ratio visuals from a
                single sentence. Switch styles effortlessly to match every story.
              </p>
            </Reveal>

            {/* Interactive Style Mood Pills */}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {VISUAL_STYLES.map((style) => {
                  const active = selectedStyle.name === style.name;
                  return (
                    <button
                      key={style.name}
                      onClick={() => setSelectedStyle(style)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                        active
                          ? 'bg-gradient-to-r from-[#6D5AE6] to-[#312E81] text-white border-transparent shadow-glow-violet'
                          : 'bg-white/75 dark:bg-[#171D3B]/75 text-[#433D6B] dark:text-[#C7C4E2] border-[#6D5AE6]/15 dark:border-[#A78BFA]/20 hover:border-[#6D5AE6]/40'
                      }`}
                    >
                      {style.name}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Large Illustrated Canvas Showcase */}
          <div className="relative">
            <ParallaxLayer offset={20}>
              <Reveal scale={0.95} duration={0.8}>
                <IllustrationFrame slot="visualize" variant="gallery">
                  {/* Subtle mood tint overlay on top-right corner */}
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-20 glass-panel rounded-2xl px-4 py-3 flex items-center gap-3 max-w-xs">
                    <span
                      className={`w-9 h-9 rounded-xl bg-gradient-to-br ${selectedStyle.gradient} shrink-0 border border-white/40 shadow-sm`}
                    />
                    <div className="text-left min-w-0">
                      <p className="text-xs font-bold text-[#11152B] dark:text-white leading-none">
                        {selectedStyle.name} Mood
                      </p>
                      <p className="text-[11px] text-[#76709C] dark:text-[#C7C4E2] mt-1 truncate">
                        {selectedStyle.note}
                      </p>
                    </div>
                  </div>
                </IllustrationFrame>
              </Reveal>
            </ParallaxLayer>

            {/* Floating Preview Card */}
            <FloatingElement
              amplitude={9}
              duration={7.2}
              className="hidden md:block absolute -top-6 right-8 z-20"
            >
              <div className="glass-panel rounded-2xl p-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6D5AE6] to-[#67E8F9] text-white flex items-center justify-center">
                  <Wand2 className="w-4 h-4" />
                </div>
                <div className="text-left pr-1">
                  <p className="text-[11px] font-bold text-[#11152B] dark:text-white leading-none">
                    Custom Ratios
                  </p>
                  <p className="text-[10px] text-[#76709C] dark:text-[#C7C4E2] mt-0.5">
                    1:1 · 16:9 · 9:16 · 4:3
                  </p>
                </div>
              </div>
            </FloatingElement>
          </div>
        </div>
      </section>

      {/* ─── SECTION D: REFINE ─── */}
      <section className="relative py-12 sm:py-16 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5 text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D5AE6] dark:text-[#C4B5FD]">
                <Layers className="w-3.5 h-3.5" />
                Chapter 04 · Refine
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#11152B] dark:text-white leading-[1.12]">
                Perfect Every{' '}
                <span className="cf-gradient-text">Detail.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                Lift subjects effortlessly from busy backgrounds and export crisp, transparent PNG
                cutouts ready for hero banners, thumbnails, presentations, and social graphics.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <Link
                to="/background-remover"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/80 dark:bg-[#171D3B]/80 border border-[#6D5AE6]/20 dark:border-[#A78BFA]/25 text-xs sm:text-sm font-semibold text-[#312E81] dark:text-[#E0E7FF] hover:border-[#6D5AE6]/50 hover:shadow-glow-violet transition-all"
              >
                <span>Open Background Remover</span>
                <ArrowRight className="w-4 h-4 text-[#6D5AE6] dark:text-[#67E8F9]" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal scale={0.96}>
              <BeforeAfterSlider />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── SECTION E: CREATEFORGE EXPERIENCE ─── */}
      <section className="relative py-12 sm:py-16 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D5AE6] dark:text-[#F5D0FE]">
                <Compass className="w-3.5 h-3.5" />
                Chapter 05 · CreateForge Experience
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#11152B] dark:text-white leading-[1.12]">
                Everything You Need.{' '}
                <span className="cf-gradient-text">One Creative Workspace.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                Your writing, visuals, cutouts, projects, and saved history stay connected inside
                one unified sanctuary built for flow.
              </p>
            </Reveal>
          </div>

          <Reveal scale={0.97}>
            <IllustrationFrame slot="world" variant="gallery" />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: FolderKanban,
                title: 'Unified Projects',
                desc: 'Keep articles, headlines, images, and cutouts neatly grouped.',
                accent: 'from-[#6D5AE6] to-[#312E81]',
              },
              {
                icon: Globe,
                title: 'SEO & Structure',
                desc: 'Organize drafts with clean Markdown and search-ready framing.',
                accent: 'from-[#A78BFA] to-[#6D5AE6]',
              },
              {
                icon: Share2,
                title: 'Connected Tools',
                desc: 'Flow directly from blog titles into articles and cover visuals.',
                accent: 'from-[#F5D0FE] to-[#A78BFA]',
              },
              {
                icon: Sparkles,
                title: 'Bilingual Interface',
                desc: 'Create seamlessly in both English and Hindi across light & dark modes.',
                accent: 'from-[#67E8F9] to-[#6D5AE6]',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full glass-panel cf-glow-border rounded-2xl p-5 text-left space-y-3 hover:-translate-y-1 transition-transform duration-300">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#11152B] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
};
