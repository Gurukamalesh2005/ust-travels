import { SITE_CONFIG } from '../data/siteConfig';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#080808]"
    >
      {/* Mobile & Tablet Portrait Layout (< lg): Full-width uncropped car visual + clean stacked introduction */}
      <div className="pt-16 sm:pt-20 lg:hidden">
        <div className="relative w-full">
          <img
            src="/images/hero-car.jpg"
            alt="UST Travels luxury white sedan set against a crimson evening skyline"
            fetchPriority="high"
            decoding="sync"
            className="block h-auto w-full object-contain"
          />
          {/* Subtle top & bottom edge gradients blending seamlessly into #080808 without obscuring the car */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#080808]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#080808] to-transparent"
          />
        </div>

        <div className="mx-auto max-w-3xl px-4 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-14">
          <div className="mb-3 inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-[#F21D2D]" />
            <span className="text-xs font-bold tracking-[0.22em] text-white uppercase sm:text-sm">
              {SITE_CONFIG.companyName}
            </span>
          </div>

          <h1 className="font-display text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl">
            UNLEASH YOUR
            <br />
            JOURNEY.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D4D4D4] sm:mt-4 sm:text-base">
            {SITE_CONFIG.heroDescription}
          </p>
        </div>
      </div>

      {/* Desktop & Laptop Layout (>= lg): Full-width cinematic car background with overlaid introduction */}
      <div className="relative hidden min-h-[620px] h-[86vh] max-h-[860px] w-full items-center lg:flex">
        <img
          src="/images/hero-car.jpg"
          alt="UST Travels luxury white sedan set against a crimson evening skyline"
          fetchPriority="high"
          decoding="sync"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[82%_center] xl:object-[72%_center]"
        />

        {/* Directional dark overlays for crisp text contrast while keeping the car prominent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/55 via-42% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808]/75 via-transparent via-22% to-[#080808]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-10 pt-16">
          <div className="max-w-md xl:max-w-xl">
            <div className="mb-4 inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-[#F21D2D]" />
              <span className="text-sm font-bold tracking-[0.24em] text-white uppercase">
                {SITE_CONFIG.companyName}
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[1.05] font-bold tracking-[-0.03em] text-white xl:text-[4rem]">
              UNLEASH YOUR
              <br />
              JOURNEY.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#D4D4D4] xl:text-lg">
              {SITE_CONFIG.heroDescription}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
