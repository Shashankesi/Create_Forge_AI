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
import { useLanguage } from '../../context/LanguageContext';

const VISUAL_STYLES = [
  { name: 'Anime', gradient: 'from-[#C4B5FD] via-[#F5D0FE] to-[#67E8F9]', note: 'Hand-painted warmth & pastel skies' },
  { name: 'Cinematic', gradient: 'from-[#11152B] via-[#27205C] to-[#6955E8]', note: 'Dramatic volumetric lighting & depth' },
  { name: 'Realistic', gradient: 'from-[#27205C] via-[#6955E8] to-[#DCE5FF]', note: 'Crisp studio photography & texture' },
  { name: '3D Render', gradient: 'from-[#6955E8] via-[#8B5CF6] to-[#67E8F9]', note: 'Soft global illumination & glass forms' },
  { name: 'Minimal', gradient: 'from-[#DCE5FF] via-[#F4F1FF] to-[#F5D0FE]', note: 'Clean negative space & editorial calm' },
];

const ARTICLE_LINES = [
  '# Building Stories That Stay With Readers',
  'Great creative work begins with clarity, emotion, and intentional pacing...',
  '## 1. Shape the Opening Spark',
  'Pair a compelling headline angle with calm visual storytelling.',
];

export const StorytellingSections = () => {
  const { t } = useLanguage();
  const [selectedStyle, setSelectedStyle] = useState(VISUAL_STYLES[0]);

  return (
    <div className="space-y-24 sm:space-y-32 lg:space-y-40">
      {/* ─── SECTION A: IMAGINE ─── */}
      <section className="relative py-12 sm:py-16 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-[#C4B5FD]/30 dark:bg-[#6955E8]/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#67E8F9]/25 dark:bg-[#67E8F9]/12 blur-[100px]"
        />
        <AmbientParticles count={10} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5 text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#C4B5FD]">
                <Cloud className="w-3.5 h-3.5" />
                {t('story1Badge')}
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#11152B] dark:text-white leading-[1.14]">
                {t('story1TitleStart')}{' '}
                <span className="cf-gradient-text">{t('story1TitleHighlight')}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                {t('story1Desc')}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {[t('story1Chip1'), t('story1Chip2'), t('story1Chip3')].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/80 dark:bg-[#171D3B]/80 border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 text-[#27205C] dark:text-[#DCE5FF]"
                  >
                    <Star className="w-3 h-3 text-[#6955E8] dark:text-[#67E8F9]" />
                    {chip}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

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
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#C4B5FD] to-[#F5D0FE] flex items-center justify-center text-[#27205C]">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div className="text-left">
                  <p className="text-[11px] font-bold text-[#11152B] dark:text-white leading-none">
                    {t('story1FloatTitle')}
                  </p>
                  <p className="text-[10px] text-[#76709C] dark:text-[#C7C4E2] mt-0.5">
                    {t('story1FloatSub')}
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
                <Cloud className="w-4 h-4 text-[#6955E8] dark:text-[#67E8F9]" />
                <span className="text-xs font-semibold text-[#27205C] dark:text-[#DCE5FF]">
                  {t('story1FloatMood')}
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
          className="pointer-events-none absolute inset-y-0 left-0 right-0 bg-gradient-to-b from-transparent via-[#DCE5FF]/45 to-transparent dark:via-[#27205C]/25"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 relative space-y-5">
            <Reveal scale={0.96}>
              <IllustrationFrame slot="create" variant="desk" />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:-mt-8 relative z-20 sm:px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="sm:col-span-7 glass-panel rounded-2xl p-4 space-y-2.5 text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#6955E8] dark:text-[#C4B5FD]">
                    <FileText className="w-3.5 h-3.5" />
                    {t('story2PreviewArticle')}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#DCE5FF] dark:bg-[#6955E8]/30 text-[#27205C] dark:text-[#DCE5FF]">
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

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="sm:col-span-5 glass-panel rounded-2xl p-4 space-y-2.5 text-left"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#27205C] dark:text-[#F5D0FE]">
                  <Heading className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#F5D0FE]" />
                  {t('story2PreviewTitles')}
                </span>
                <div className="space-y-1.5 text-[11px] text-[#433D6B] dark:text-[#C7C4E2]">
                  {[
                    '10 Ways Calm Design Boosts Reader Focus',
                    'From Blank Page to Story in Five Minutes',
                    'A Visual Guide to Creative Momentum',
                  ].map((title, i) => (
                    <div
                      key={i}
                      className="px-2.5 py-1.5 rounded-lg bg-[#F4F1FF]/90 dark:bg-[#11152B]/65 border border-[#6955E8]/12 dark:border-[#C4B5FD]/15 leading-snug"
                    >
                      {title}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-5 text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#F5D0FE]">
                <FileText className="w-3.5 h-3.5" />
                {t('story2Badge')}
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#11152B] dark:text-white leading-[1.14]">
                {t('story2TitleStart')}{' '}
                <span className="cf-gradient-text">{t('story2TitleHighlight')}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                {t('story2Desc')}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="space-y-2.5 text-sm text-[#27205C] dark:text-[#DCE5FF]">
                {[t('story2Bullet1'), t('story2Bullet2'), t('story2Bullet3')].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6955E8] dark:text-[#67E8F9] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/article"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#6955E8] dark:text-[#67E8F9] hover:gap-2.5 transition-all"
                >
                  <span>{t('story2LinkArticle')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-[#C4B5FD]">•</span>
                <Link
                  to="/titles"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#27205C] dark:text-[#C4B5FD] hover:gap-2.5 transition-all"
                >
                  <span>{t('story2LinkTitles')}</span>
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
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[48rem] h-[28rem] rounded-full bg-gradient-to-r from-[#6955E8]/15 via-[#F5D0FE]/20 to-[#67E8F9]/15 blur-[110px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <Reveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#67E8F9]">
                <ImageIcon className="w-3.5 h-3.5" />
                {t('story3Badge')}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#11152B] dark:text-white leading-[1.14]">
                {t('story3TitleStart')}{' '}
                <span className="cf-gradient-text">{t('story3TitleHighlight')}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                {t('story3Desc')}
              </p>
            </Reveal>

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
                          ? 'bg-gradient-to-r from-[#6955E8] to-[#27205C] text-white border-transparent shadow-glow-violet'
                          : 'bg-white/75 dark:bg-[#171D3B]/75 text-[#433D6B] dark:text-[#C7C4E2] border-[#6955E8]/15 dark:border-[#C4B5FD]/20 hover:border-[#6955E8]/40'
                      }`}
                    >
                      {style.name}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <ParallaxLayer offset={20}>
              <Reveal scale={0.95} duration={0.8}>
                <IllustrationFrame slot="visualize" variant="gallery">
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-20 glass-panel rounded-2xl px-4 py-3 flex items-center gap-3 max-w-xs">
                    <span
                      className={`w-9 h-9 rounded-xl bg-gradient-to-br ${selectedStyle.gradient} shrink-0 border border-white/40 shadow-sm`}
                    />
                    <div className="text-left min-w-0">
                      <p className="text-xs font-bold text-[#11152B] dark:text-white leading-none">
                        {selectedStyle.name} {t('story3MoodLabel')}
                      </p>
                      <p className="text-[11px] text-[#76709C] dark:text-[#C7C4E2] mt-1 truncate">
                        {selectedStyle.note}
                      </p>
                    </div>
                  </div>
                </IllustrationFrame>
              </Reveal>
            </ParallaxLayer>

            <FloatingElement
              amplitude={9}
              duration={7.2}
              className="hidden md:block absolute -top-6 right-8 z-20"
            >
              <div className="glass-panel rounded-2xl p-3 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6955E8] to-[#67E8F9] text-white flex items-center justify-center">
                  <Wand2 className="w-4 h-4" />
                </div>
                <div className="text-left pr-1">
                  <p className="text-[11px] font-bold text-[#11152B] dark:text-white leading-none">
                    {t('story3RatiosTitle')}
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#C4B5FD]">
                <Layers className="w-3.5 h-3.5" />
                {t('story4Badge')}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#11152B] dark:text-white leading-[1.14]">
                {t('story4TitleStart')}{' '}
                <span className="cf-gradient-text">{t('story4TitleHighlight')}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                {t('story4Desc')}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <Link
                to="/background-remover"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/80 dark:bg-[#171D3B]/80 border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 text-xs sm:text-sm font-semibold text-[#27205C] dark:text-[#DCE5FF] hover:border-[#6955E8]/50 hover:shadow-glow-violet transition-all"
              >
                <span>{t('story4Cta')}</span>
                <ArrowRight className="w-4 h-4 text-[#6955E8] dark:text-[#67E8F9]" />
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#F5D0FE]">
                <Compass className="w-3.5 h-3.5" />
                {t('story5Badge')}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#11152B] dark:text-white leading-[1.14]">
                {t('story5TitleStart')}{' '}
                <span className="cf-gradient-text">{t('story5TitleHighlight')}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                {t('story5Desc')}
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
                title: t('story5Card1Title'),
                desc: t('story5Card1Desc'),
                accent: 'from-[#6955E8] to-[#27205C]',
              },
              {
                icon: Globe,
                title: t('story5Card2Title'),
                desc: t('story5Card2Desc'),
                accent: 'from-[#8B5CF6] to-[#6955E8]',
              },
              {
                icon: Share2,
                title: t('story5Card3Title'),
                desc: t('story5Card3Desc'),
                accent: 'from-[#F5D0FE] to-[#8B5CF6]',
              },
              {
                icon: Sparkles,
                title: t('story5Card4Title'),
                desc: t('story5Card4Desc'),
                accent: 'from-[#67E8F9] to-[#6955E8]',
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
