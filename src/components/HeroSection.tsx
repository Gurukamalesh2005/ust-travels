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
      className="relative flex min-h-[100svh] w-full items-start overflow-hidden bg-[#080808] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[92vh] lg:max-h-[940px] lg:items-center lg:pt-20 lg:pb-16"
    >
      {/* Unified full-screen hero visual: hero 2.0.jpeg with smooth zoom-out-to-zoom-in camera movement */}
      <div
        aria-hidden="true"
        className="hero-dolly-car pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
      >
        <img
          src="/images/hero-3.0.jpeg"
          alt="UST Travels luxury silver Mercedes against a crimson skyline atmosphere"
          fetchPriority="high"
          decoding="sync"
          className="animate-hero-car h-full w-full origin-[64%_58%] object-cover object-[66%_56%] sm:object-[64%_55%] lg:origin-[66%_56%] lg:object-[70%_56%]"
        />
        {/* Soft inner vignette so the 0.96 -> 1.06 camera zoom blends seamlessly at all edges */}
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_90px_36px_#080808]" />
      </div>

      {/* Subtle crimson atmospheric depth glow */}
      <div
        aria-hidden="true"
        className="hero-dolly-bg animate-hero-crimson pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_72%_38%,rgba(242,29,45,0.16),transparent_70%)]"
      />

      {/* Top header readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#080808]/90 via-[#080808]/45 to-transparent"
      />

      {/* Directional readability scrims behind overlaid hero copy (mobile & desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/30 via-45% to-transparent lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#080808]/92 via-[#080808]/55 via-46% to-transparent lg:block"
      />

      {/* Bottom continuity gradient into the rest of the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808] via-[#080808]/45 to-transparent"
      />

      {/* Single unified overlaid UST TRAVELS branding, headline & CTA */}
      <div className="hero-dolly-copy relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-lg drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] lg:max-w-md xl:max-w-xl">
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

          <p className="animate-hero-desc mt-3.5 max-w-md text-sm leading-relaxed text-[#E6E6E6] sm:mt-5 sm:text-base lg:max-w-lg lg:text-lg">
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
    </section>
  );
}
