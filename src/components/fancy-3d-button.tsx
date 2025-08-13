// Fancy3DButtons.tsx
'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

type Fancy3DButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'accent' | 'orange' | 'sky';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLButtonElement>) => void;
  ariaLabel?: string | null;
  className?: string;
}

export default function Fancy3DButton({
  children,
  variant = 'primary', // primary | ghost | accent
  size = 'md', // sm | md | lg
  icon = null,
  onClick = () => {},
  ariaLabel = null,
  className = '',
}: Fancy3DButtonProps) {
  // pointer-aware parallax
  const ref = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Preload the audio on component mount for faster playback
    if (typeof window !== 'undefined') {
        audioRef.current = new Audio('https://uploads.codesandbox.io/uploads/user/e018dd69-033d-4c33-a864-884d5964a2f2/m-Et-click.mp3');
    }
  }, []);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useTransform(pointerY, [ -50, 50 ], [ 8, -8 ]);
  const rotateY = useTransform(pointerX, [ -50, 50 ], [ -8, 8 ]);
  const shadowShiftX = useTransform(pointerX, [-50,50], [-12,12]);
  const shadowShiftY = useTransform(pointerY, [-50,50], [-12,12]);

  const [supportsPointer, setSupportsPointer] = useState(true);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    // detect coarse pointers (touch) to disable parallax where it doesn't make sense
    const mq = window.matchMedia('(pointer: coarse)');
    setSupportsPointer(!mq.matches);
    const handler = (e: MediaQueryListEvent) => setSupportsPointer(!e.matches);
    try { mq.addEventListener('change', handler); } catch(e) { (e as any).addListener(handler); }
    return () => { try { mq.removeEventListener('change', handler);} catch(e){ (e as any).removeListener(handler); } };
  }, []);
  
  const handleMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current || !supportsPointer) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) - rect.width/2; // centered
    const y = (e.clientY - rect.top) - rect.height/2;
    const normX = Math.max(Math.min(x / (rect.width/2) * 50, 50), -50);
    const normY = Math.max(Math.min(y / (rect.height/2) * 50, 50), -50);
    pointerX.set(normX);
    pointerY.set(normY);
  }, [pointerX, pointerY, supportsPointer]);

  const handleLeave = useCallback(() => { pointerX.set(0); pointerY.set(0); }, [pointerX, pointerY]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLButtonElement>) => {
    audioRef.current?.play().catch(error => console.error("Audio play failed", error));
    onClick(e);
  };


  const sizes: Record<string, string> = {
    sm: 'px-3 py-2 text-sm gap-2',
    md: 'px-5 py-3 text-base gap-3',
    lg: 'px-6 py-4 text-lg gap-4'
  };

  // visual variants (gradients + shadow colors)
  const variantStyles = {
    primary: {
      bg: 'bg-gradient-to-tr from-indigo-500 via-violet-600 to-pink-500',
      ring: 'ring-indigo-300/50',
      glow: 'shadow-[0_15px_40px_rgba(99,102,241,0.18)]',
      inner: 'bg-gradient-to-b from-white/20 to-white/6'
    },
    accent: {
      bg: 'bg-gradient-to-tr from-emerald-400 via-lime-400 to-yellow-400',
      ring: 'ring-emerald-200/50',
      glow: 'shadow-[0_15px_35px_rgba(16,185,129,0.14)]',
      inner: 'bg-gradient-to-b from-white/18 to-white/4'
    },
    ghost: {
      bg: 'bg-white/5 backdrop-blur-sm border border-white/10',
      ring: 'ring-white/20',
      glow: 'shadow-[0_10px_30px_rgba(0,0,0,0.18)]',
      inner: 'bg-gradient-to-b from-white/6 to-white/3'
    },
    orange: {
        bg: 'bg-gradient-to-tr from-orange-400 via-amber-500 to-yellow-500',
        ring: 'ring-orange-300/50',
        glow: 'shadow-[0_15px_40px_rgba(251,146,60,0.2)]',
        inner: 'bg-gradient-to-b from-white/20 to-white/5'
    },
    sky: {
        bg: 'bg-gradient-to-tr from-sky-400 via-cyan-400 to-blue-500',
        ring: 'ring-sky-300/50',
        glow: 'shadow-[0_15px_40px_rgba(56,189,248,0.18)]',
        inner: 'bg-gradient-to-b from-white/20 to-white/5'
    }
  };

  const vs = variantStyles[variant] || variantStyles.primary;

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseOut={handleLeave}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(e); } }}
      aria-label={ariaLabel || (typeof children === 'string' ? children : 'button')}
      className={`relative inline-flex items-center justify-center select-none rounded-2xl transform-gpu ${sizes[size]} ${className}`}
      style={{
        perspective: 1000,
        WebkitTapHighlightColor: 'transparent'
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98, y: 2 }}
      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
    >
      {/* 3D base shadow layer */}
      <motion.span
        style={{ translateX: shadowShiftX, translateY: shadowShiftY }}
        className={`absolute -inset-0.5 rounded-2xl blur-xl opacity-60 ${vs.glow}`}
        aria-hidden
      />

      {/* main face */}
      <motion.span
        style={{ rotateX, rotateY }}
        className={`relative z-10 rounded-2xl ${vs.bg} ${vs.inner} flex items-center justify-center`}
      >
        {/* subtle bevel using pseudo-element effect via inner span */}
        <span className="z-20 flex items-center justify-center text-white">
          {icon && <span className="inline-flex items-center justify-center text-white/95">{icon}</span>}
          <span className="ml-2 font-semibold">{children}</span>
        </span>
      </motion.span>

      {/* highlight gloss */}
      <motion.span
        className="pointer-events-none absolute left-0 top-0 w-full h-full rounded-2xl overflow-hidden"
        style={{
          mixBlendMode: 'screen',
          opacity: 0.6
        }}
      >
        <motion.span
          className="absolute -left-24 top-0 w-48 h-48 rounded-full opacity-40"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.28), rgba(255,255,255,0))',
            filter: 'blur(18px)'
          }}
        />
      </motion.span>

      {/* focus ring for accessibility */}
      <span className={`absolute -inset-px rounded-2xl ring-offset-2 focus:outline-none focus-visible:ring-4 ${vs.ring} opacity-0 transition-opacity duration-150`}></span>

    </motion.button>
  );
}
