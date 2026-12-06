import { useEffect, useRef } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const el = parallaxRef.current;
      if (!el) return;
      // Subtle depth parallax capped within the hero viewport
      const offset = Math.min(window.scrollY, 800) * 0.14;
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] w-full items-end overflow-hidden bg-[#080808] pt-24 pb-12 sm:min-h-[90svh] sm:pb-16 lg:min-h-[92vh] lg:max-h-[920px] lg:items-center lg:pt-20 lg:pb-16"
    >
      {/* Parallax wrapper + slow zoom-in car background */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src="/images/hero-car.jpg"
          alt="UST Travels luxury white sedan set against a crimson evening skyline"
          fetchPriority="high"
          decoding="sync"
          className="animate-hero-bg h-full w-full object-cover object-[64%_42%] sm:object-[66%_center] md:object-[72%_center] lg:object-[78%_center] xl:object-[70%_center]"
        />
      </div>

      {/* Subtle crimson ambient light bloom */}
      <div
        aria-hidden="true"
        className="animate-hero-glow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_60%_38%,rgba(242,29,45,0.14),transparent_70%)] lg:bg-[radial-gradient(ellipse_55%_60%_at_74%_48%,rgba(242,29,45,0.16),transparent_68%)]"
      />

      {/* Top header readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080808]/75 via-[#080808]/25 to-transparent"
      />

      {/* Mobile & tablet bottom-up gradient for crisp text contrast while keeping the car bright above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/70 via-36% to-transparent lg:via-[#080808]/20 lg:via-20%"
      />

      {/* Desktop left-to-right directional overlay behind the introduction */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#080808]/92 via-[#080808]/45 via-44% to-transparent lg:block"
      />

      {/* Overlaid UST TRAVELS branding & introduction */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-lg drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] lg:max-w-md xl:max-w-xl">
          <div className="animate-hero-brand mb-3.5 inline-flex items-center gap-3 sm:mb-4">
            <span
              aria-hidden="true"
              className="h-0.5 w-7 rounded-full bg-[#F21D2D] shadow-[0_0_10px_rgba(242,29,45,0.6)] sm:w-8"
            />
            <span className="text-xs font-bold tracking-[0.26em] text-white/95 uppercase sm:text-sm">
              {SITE_CONFIG.companyName}
            </span>
          </div>

          <h1 className="font-display text-[2.35rem] leading-[1.04] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem]">
            <span className="block overflow-hidden">
              <span className="animate-hero-line-1 block">UNLEASH YOUR</span>
            </span>
            <span className="block overflow-hidden">
              <span className="animate-hero-line-2 block">JOURNEY.</span>
            </span>
          </h1>

          <p className="animate-hero-desc mt-4 max-w-md text-sm leading-relaxed text-[#E0E0E0] sm:mt-5 sm:text-base lg:max-w-lg lg:text-lg">
            {SITE_CONFIG.heroDescription}
          </p>
        </div>
      </div>
    </section>
  );
}
