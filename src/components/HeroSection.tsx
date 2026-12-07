import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const LINE_1_CHARS = Array.from('UNLEASH YOUR');
const LINE_2_CHARS = Array.from('JOURNEY');

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      section.style.setProperty('--hero-scroll', '0');
      return;
    }

    let rafId = 0;

    const updateScrollProgress = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const height = Math.max(rect.height, 1);
      // Normalized 0..1 progress as hero leaves the top of the viewport
      const progress = Math.min(Math.max(-rect.top / (height * 0.85), 0), 1);
      section.style.setProperty('--hero-scroll', progress.toFixed(4));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollProgress);
      }
    };

    updateScrollProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#080808] pt-20 pb-4 sm:min-h-[820px] sm:pt-24 sm:pb-8 lg:min-h-[92vh] lg:max-h-[940px] lg:flex-row lg:items-center lg:justify-start lg:pt-20 lg:pb-16"
    >
      {/* Plane 1: Deep crimson background atmosphere + South India / global horizon */}
      <div
        aria-hidden="true"
        className="hero-dolly-bg pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Crimson sky & radial ambient bloom */}
        <div className="animate-hero-crimson absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_75%_26%,rgba(198,18,32,0.38),rgba(90,8,14,0.18)_48%,transparent_76%)] lg:bg-[radial-gradient(ellipse_62%_64%_at_74%_42%,rgba(215,20,34,0.34),rgba(90,8,14,0.16)_52%,transparent_75%)]" />

        {/* Subtle atmospheric globe & flight-arc silhouette (matching hero 2.0) */}
        <svg
          viewBox="0 0 600 600"
          fill="none"
          className="animate-hero-atmosphere absolute -top-6 -right-24 h-[360px] w-[360px] opacity-35 sm:right-[-40px] sm:h-[460px] sm:w-[460px] lg:top-6 lg:right-[-2%] lg:h-[560px] lg:w-[560px] lg:opacity-40"
        >
          <defs>
            <radialGradient id="ustGlobeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F21D2D" stopOpacity="0.24" />
              <stop offset="70%" stopColor="#F21D2D" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#F21D2D" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="330" cy="270" r="210" fill="url(#ustGlobeGlow)" />
          <circle
            cx="330"
            cy="270"
            r="175"
            stroke="#F21D2D"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <ellipse
            cx="330"
            cy="270"
            rx="175"
            ry="66"
            stroke="#F21D2D"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <ellipse
            cx="330"
            cy="270"
            rx="84"
            ry="175"
            stroke="#F21D2D"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          {/* Subtle flight trajectory arc */}
          <path
            d="M40 370 C 170 155, 360 72, 560 112"
            stroke="#F21D2D"
            strokeOpacity="0.4"
            strokeWidth="1.4"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      {/* Plane 2: Foreground car stage with cinematic dolly-zoom & parallax */}
      <div className="hero-dolly-car pointer-events-none relative order-2 mt-4 aspect-[1268/693] w-full shrink-0 overflow-hidden lg:absolute lg:inset-0 lg:order-none lg:mt-0 lg:aspect-auto lg:h-full">
        <img
          src="/images/hero-car.jpg"
          alt="UST Travels silver luxury Mercedes sedan set against a crimson evening skyline"
          fetchPriority="high"
          decoding="sync"
          className="animate-hero-car h-full w-full origin-[52%_55%] object-contain object-center lg:origin-[64%_56%] lg:object-cover lg:object-[78%_center] xl:object-[70%_center]"
        />

        {/* Mobile & Tablet seamless edge fades (car body stays 100% unobstructed) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-[#080808] via-[#080808]/35 to-transparent lg:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-transparent lg:hidden"
        />
      </div>

      {/* Desktop readability & atmosphere scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-[#080808]/80 via-[#080808]/25 to-transparent lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#080808] via-[#080808]/20 via-22% to-transparent lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#080808]/94 via-[#080808]/48 via-44% to-transparent lg:block"
      />

      {/* Plane 3: Overlaid UST TRAVELS branding, typography & CTA */}
      <div className="hero-dolly-copy relative z-10 order-1 mx-auto w-full max-w-7xl px-5 pt-2 sm:px-8 sm:pt-4 lg:order-none lg:px-10 lg:pt-0">
        <div className="max-w-lg drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] lg:max-w-md xl:max-w-xl">
          <div className="animate-hero-brand mb-3.5 inline-flex items-center gap-3 sm:mb-4">
            <span
              aria-hidden="true"
              className="h-0.5 w-7 rounded-full bg-[#F21D2D] shadow-[0_0_10px_rgba(242,29,45,0.65)] sm:w-8"
            />
            <span className="animate-hero-brand-track text-xs font-bold tracking-[0.26em] text-white/95 uppercase sm:text-sm">
              {SITE_CONFIG.companyName}
            </span>
          </div>

          <h1
            aria-label={SITE_CONFIG.tagline}
            className="font-display text-[clamp(2rem,8vw,2.85rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem]"
          >
            <span aria-hidden="true" className="block overflow-hidden">
              {LINE_1_CHARS.map((char, idx) => (
                <span
                  key={`l1-${idx}`}
                  style={{ animationDelay: `${300 + idx * 22}ms` }}
                  className="animate-hero-char"
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="block overflow-hidden">
              {LINE_2_CHARS.map((char, idx) => (
                <span
                  key={`l2-${idx}`}
                  style={{ animationDelay: `${520 + idx * 24}ms` }}
                  className="animate-hero-char hero-headline-accent"
                >
                  {char}
                </span>
              ))}
              <span
                style={{ animationDelay: `${520 + LINE_2_CHARS.length * 24}ms` }}
                className="animate-hero-char text-[#F21D2D]"
              >
                .
              </span>
            </span>
          </h1>

          <p className="animate-hero-desc mt-3.5 max-w-md text-sm leading-relaxed text-[#E0E0E0] sm:mt-5 sm:text-base lg:max-w-lg lg:text-lg">
            {SITE_CONFIG.heroDescription}
          </p>

          <div className="animate-hero-cta mt-5 sm:mt-7">
            <a
              href="#booking"
              className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#F21D2D] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(242,29,45,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d61625] hover:shadow-[0_12px_32px_rgba(242,29,45,0.55)] sm:px-7 sm:py-3"
            >
              <span>Book Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom continuity gradient into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808] to-transparent"
      />
    </section>
  );
}
