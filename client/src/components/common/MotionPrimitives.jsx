import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

/**
 * Scroll-triggered fade & slide reveal.
 * Uses amount: 'some' so tall sections on mobile always animate reliably.
 */
export const Reveal = ({
  children,
  delay = 0,
  duration = 0.7,
  y = 28,
  x = 0,
  scale = 1,
  className = '',
  as = 'div',
}) => {
  const Component = motion[as] || motion.div;
  return (
    <Component
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: EASE_CINEMATIC }}
      className={className}
    >
      {children}
    </Component>
  );
};

/**
 * Staggered children entrance wrapper.
 */
export const StaggerContainer = ({
  children,
  className = '',
  stagger = 0.08,
  delayChildren = 0.05,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, className = '', y = 24 }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: EASE_CINEMATIC },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Gentle GPU-friendly vertical parallax wrapper linked to scroll position.
 */
export const ParallaxLayer = ({
  children,
  offset = 36,
  className = '',
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.25,
  });
  const y = useTransform(smoothProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  );
};

/**
 * Subtle bobbing floating wrapper for decorative badges, clouds, and cards.
 */
export const FloatingElement = ({
  children,
  className = '',
  amplitude = 8,
  duration = 6,
  delay = 0,
  rotate = 0,
}) => {
  return (
    <motion.div
      animate={{
        y: [-amplitude / 2, amplitude / 2, -amplitude / 2],
        rotate: rotate ? [-rotate, rotate, -rotate] : 0,
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ willChange: 'transform' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Interactive 3D subtle tilt card on pointer hover (desktop only).
 */
export const TiltCard = ({ children, className = '', intensity = 6 }) => {
  const ref = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e) => {
    if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(1000px) rotateX(${(-y * intensity).toFixed(2)}deg) rotateY(${(x * intensity).toFixed(2)}deg)`
    );
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
      }}
      className={className}
    >
      {children}
    </div>
  );
};

/**
 * Subtle floating luminous particles for whimsical storytelling atmosphere.
 */
export const AmbientParticles = ({ count = 14, className = '' }) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 17 + 7) % 94 + 3}%`,
    top: `${(i * 29 + 11) % 86 + 5}%`,
    size: (i % 3) + 2,
    duration: 5 + (i % 5) * 1.4,
    delay: (i % 4) * 0.8,
    color:
      i % 3 === 0
        ? 'bg-[#67E8F9]/60'
        : i % 3 === 1
        ? 'bg-[#A78BFA]/60'
        : 'bg-[#F5D0FE]/70',
  }));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className={`absolute rounded-full blur-[0.5px] ${p.color}`}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size * 2}px`,
            height: `${p.size * 2}px`,
            willChange: 'transform, opacity',
          }}
          animate={{
            y: [-10, 12, -10],
            opacity: [0.25, 0.85, 0.25],
            scale: [0.9, 1.25, 0.9],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};
