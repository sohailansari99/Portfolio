import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * LivingBackground — fixed layer behind all content with:
 * 1. Three slow-drifting blurred gradient blobs (transform-only, will-change)
 * 2. SVG paper-grain overlay at ~3% opacity in soft-light blend mode
 * 3. Soft vignette darkening edges (dark mode) / warming edges (light mode)
 * 4. Scroll-linked color-shift via Framer Motion useScroll + useTransform
 * 5. Cursor-following radial spotlight (desktop only, spring-damped)
 * Hides drift/spotlight on touch devices and respects prefers-reduced-motion.
 */
export function LivingBackground() {
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(prefersReduced.matches);

    const onReducedChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    prefersReduced.addEventListener('change', onReducedChange);

    const onMouseMove = (e: MouseEvent) => {
      if (!prefersReduced.matches) {
        setMousePos({ x: e.clientX, y: e.clientY });
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      prefersReduced.removeEventListener('change', onReducedChange);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  // ── Scroll-linked tint shift ──
  const { scrollYProgress } = useScroll();

  // Hero → terracotta strongest  |  About → amber  |  TechStack → forest
  // Projects → terracotta (lower)  |  DevOps → forest  |  Contact → amber+terra
  const glowAOps = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.55, 0.75, 1],
    [0.35, 0.15, 0.18, 0.32, 0.15, 0.28]
  );
  const glowBOps = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.55, 0.75, 1],
    [0.12, 0.38, 0.22, 0.12, 0.38, 0.32]
  );
  const glowCOps = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35, 0.55, 0.75, 1],
    [0.18, 0.18, 0.40, 0.18, 0.42, 0.22]
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {/* ── Gradient blobs ── */}
      {isReducedMotion ? (
        /* Static fallback: simple gradient blend */
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 20%, var(--glow-a) 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, var(--glow-b) 0%, transparent 50%), radial-gradient(ellipse at 40% 90%, var(--glow-c) 0%, transparent 50%)',
            opacity: 0.3,
          }}
        />
      ) : (
        <>
          {/* Blob A — Terracotta (top-left area) */}
          <motion.div
            className="blob-drift-a absolute rounded-full"
            style={{
              width: '48vw',
              height: '48vw',
              top: '-8%',
              left: '-8%',
              backgroundColor: 'var(--glow-a)',
              filter: 'blur(100px)',
              opacity: glowAOps,
            }}
          />

          {/* Blob B — Amber (right area) */}
          <motion.div
            className="blob-drift-b absolute rounded-full"
            style={{
              width: '54vw',
              height: '54vw',
              top: '25%',
              right: '-12%',
              backgroundColor: 'var(--glow-b)',
              filter: 'blur(110px)',
              opacity: glowBOps,
            }}
          />

          {/* Blob C — Forest (bottom area) */}
          <motion.div
            className="blob-drift-c absolute rounded-full"
            style={{
              width: '58vw',
              height: '58vw',
              bottom: '-18%',
              left: '15%',
              backgroundColor: 'var(--glow-c)',
              filter: 'blur(120px)',
              opacity: glowCOps,
            }}
          />
        </>
      )}

      {/* ── Paper grain overlay (SVG feTurbulence) ── */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-soft-light"
        style={{ opacity: 0.035, zIndex: 1 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <filter id="paperGrain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves="4"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix
                type="saturate"
                values="0"
                in="noise"
                result="desat"
              />
            </filter>
          </defs>
          <rect
            width="100%"
            height="100%"
            filter="url(#paperGrain)"
            opacity="1"
          />
        </svg>
      </div>

      {/* ── Vignette ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isReducedMotion
            ? 'transparent'
            : 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.14) 100%)',
          zIndex: 1,
        }}
      />

      {/* ── Cursor spotlight (desktop, non-reduced-motion only) ── */}
      <div
        className="cursor-light absolute rounded-full pointer-events-none"
        style={{
          width: 500,
          height: 500,
          left: mousePos.x - 250,
          top: mousePos.y - 250,
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
          opacity: 0.1,
          filter: 'blur(40px)',
          transition: 'left 0.15s ease-out, top 0.15s ease-out',
        }}
      />
    </div>
  );
}
