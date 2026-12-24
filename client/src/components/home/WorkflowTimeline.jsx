import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Lightbulb, Compass, Sparkles, SlidersHorizontal, Send } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';
import { useLanguage } from '../../context/LanguageContext';

export const WorkflowTimeline = () => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 55%'],
  });
  const smoothScale = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
  });
  const scaleX = useTransform(smoothScale, [0, 1], [0.05, 1]);
  const scaleY = useTransform(smoothScale, [0, 1], [0.05, 1]);

  const steps = [
    {
      num: '01',
      title: t('howStep1Title'),
      desc: t('howStep1Desc'),
      icon: Lightbulb,
      gradient: 'from-[#6955E8] to-[#27205C]',
    },
    {
      num: '02',
      title: t('howStep2Title'),
      desc: t('howStep2Desc'),
      icon: Compass,
      gradient: 'from-[#8B5CF6] to-[#6955E8]',
    },
    {
      num: '03',
      title: t('howStep3Title'),
      desc: t('howStep3Desc'),
      icon: Sparkles,
      gradient: 'from-[#C4B5FD] to-[#F5D0FE]',
    },
    {
      num: '04',
      title: t('howStep4Title'),
      desc: t('howStep4Desc'),
      icon: SlidersHorizontal,
      gradient: 'from-[#67E8F9] to-[#6955E8]',
    },
    {
      num: '05',
      title: t('howStep5Title'),
      desc: t('howStep5Desc'),
      icon: Send,
      gradient: 'from-[#27205C] to-[#67E8F9]',
    },
  ];

  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-chip text-[11px] font-bold uppercase tracking-[0.16em] text-[#6955E8] dark:text-[#C4B5FD]">
              {t('howBadge')}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#11152B] dark:text-white leading-[1.12]">
              {t('howHeadingStart')}{' '}
              <span className="cf-gradient-text">{t('howHeadingHighlight')}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-sm sm:text-base text-[#433D6B] dark:text-[#C7C4E2]">
              {t('howSubtitle')}
            </p>
          </Reveal>
        </div>

        <div ref={containerRef} className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-0.5 bg-[#6955E8]/15 dark:bg-[#C4B5FD]/20 rounded-full overflow-hidden"
          >
            <motion.div
              style={{ scaleX, transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-[#6955E8] via-[#8B5CF6] to-[#67E8F9]"
            />
          </div>

          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-7 w-0.5 bg-[#6955E8]/15 dark:bg-[#C4B5FD]/20 rounded-full overflow-hidden"
          >
            <motion.div
              style={{ scaleY, transformOrigin: '50% 0%' }}
              className="w-full h-full bg-gradient-to-b from-[#6955E8] via-[#8B5CF6] to-[#67E8F9]"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-5 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.num} delay={idx * 0.08} y={22}>
                  <div className="relative flex lg:flex-col items-start lg:items-center gap-5 lg:gap-4 text-left lg:text-center group">
                    <div
                      className={`relative z-10 w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br ${step.gradient} text-white flex items-center justify-center shadow-[0_12px_28px_-10px_rgba(105,85,232,0.6)] border border-white/25 group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 lg:w-full glass-panel rounded-2xl p-5 space-y-2 border border-[#6955E8]/15 dark:border-[#C4B5FD]/20 group-hover:border-[#6955E8]/40 transition-colors">
                      <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#6955E8] dark:text-[#67E8F9]">
                        {step.num}
                      </span>
                      <h3 className="font-display text-base font-bold text-[#11152B] dark:text-white leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-xs text-[#433D6B] dark:text-[#C7C4E2] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
