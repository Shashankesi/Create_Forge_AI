import React, { useRef, useState } from 'react';

/**
 * SpotlightCard — Cursor-following light reflection + gentle 3D tilt (desktop only).
 * Automatically falls back to flat elevation on touch/coarse-pointer devices.
 */
export const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = 'rgba(105, 85, 232, 0.14)',
  tiltIntensity = 5,
}) => {
  const ref = useRef(null);
  const [state, setState] = useState({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    hovering: false,
  });

  const handleMouseMove = (e) => {
    if (!ref.current || window.matchMedia?.('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setState({
      x: px,
      y: py,
      rx: -ny * tiltIntensity,
      ry: nx * tiltIntensity,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setState((prev) => ({ ...prev, rx: 0, ry: 0, hovering: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg) translateY(${state.hovering ? -3 : 0}px)`,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Dynamic cursor-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: state.hovering ? 1 : 0,
          background: `radial-gradient(280px circle at ${state.x}% ${state.y}%, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
