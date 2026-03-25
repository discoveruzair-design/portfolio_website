'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '@/lib/theme-provider';

interface CursorState {
  x: number;
  y: number;
  isHovering: boolean;
  isVisible: boolean;
}

export function CustomCursor() {
  const { theme } = useTheme();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const [state, setState] = useState<CursorState>({
    x: -100,
    y: -100,
    isHovering: false,
    isVisible: false,
  });

  const springConfig = {
    stiffness: 500,
    damping: 28,
    mass: 0.5,
  };

  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const isDesktop = window.matchMedia('(pointer: fine)').matches;

    if (!isDesktop) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setState(prev => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        isVisible: true,
      }));
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseEnter = () => {
      setState(prev => ({ ...prev, isVisible: true }));
    };

    const handleMouseLeave = () => {
      setState(prev => ({ ...prev, isVisible: false }));
    };

    const handleInteractiveHover = () => {
      setState(prev => ({ ...prev, isHovering: true }));
    };

    const handleInteractiveLeave = () => {
      setState(prev => ({ ...prev, isHovering: false }));
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea, select');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', handleInteractiveHover);
      el.addEventListener('mouseleave', handleInteractiveLeave);
    });

    const observer = new MutationObserver(() => {
      const newInteractives = document.querySelectorAll('a, button, [role="button"], input, textarea, select');
      newInteractives.forEach(el => {
        el.addEventListener('mouseenter', handleInteractiveHover);
        el.addEventListener('mouseleave', handleInteractiveLeave);
      });
    });

    const observerConfig = { childList: true, subtree: true };
    observer.observe(document.body, observerConfig);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', handleInteractiveHover);
        el.removeEventListener('mouseleave', handleInteractiveLeave);
      });
      observer.disconnect();
    };
  }, [cursorX, cursorY]);

  if (!state.isVisible) return null;

  const isDark = theme === 'dark';

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-normal"
        style={{
          x: springX,
          y: springY,
        }}
      >
        <motion.div
          className="relative rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            width: 32,
            height: 32,
          }}
          animate={{
            scale: state.isHovering ? 1.4 : 1,
          }}
          transition={{
            duration: 0.2,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          {/* Outer glow */}
          <div
            className="absolute inset-0 rounded-full transition-opacity duration-200"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0) 70%)'
                : 'radial-gradient(circle, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0) 70%)',
              filter: 'blur(6px)',
            }}
          />

          {/* Glass effect container */}
          <div
            className="absolute inset-0 rounded-full backdrop-blur-xs transition-transform duration-200"
            style={{
              background: isDark
                ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(24, 24, 23, 0.6) 100%)'
                : 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 100%)',
              border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)'}`,
              boxShadow: isDark
                ? 'inset 0 0 15px rgba(255, 255, 255, 0.03), 0 0 1px rgba(255, 255, 255, 0.15)'
                : 'inset 0 0 15px rgba(0, 0, 0, 0.03), 0 0 1px rgba(0, 0, 0, 0.08)',
            }}
          />

          {/* Inner highlight */}
          <div
            className="absolute top-1 left-1 w-2.5 h-2.5 rounded-full opacity-40"
            style={{
              background: isDark
                ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, transparent 100%)'
                : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, transparent 100%)',
            }}
          />

          {/* Center dot */}
          <div
            className="rounded-full transition-all duration-200"
            style={{
              width: state.isHovering ? 0 : 4,
              height: state.isHovering ? 0 : 4,
              background: isDark ? '#ffffff' : '#0a0a0a',
              opacity: isDark ? 0.8 : 0.6,
            }}
          />
        </motion.div>
      </motion.div>

      {/* Global cursor: none for desktop */}
      <style jsx global>{`
        @media (pointer: fine) {
          body {
            cursor: none !important;
          }
          a, button, [role="button"], input, textarea, select {
            cursor: none !important;
          }
        }
        @media (pointer: coarse) {
          body {
            cursor: auto !important;
          }
        }
      `}</style>
    </>
  );
}
