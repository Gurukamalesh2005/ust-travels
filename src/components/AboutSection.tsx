import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/5 bg-[#080808] pt-12 pb-16 sm:pt-14 sm:pb-20 lg:pt-10 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Row — Mirrors the reference section header peeking below the hero */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 sm:pb-12">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#F21D2D] uppercase">
              About UST Travels
            </p>
            <h2 className="font-display text-[clamp(1.65rem,5.5vw,2.25rem)] font-bold tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.6rem]">
              YOUR JOURNEY, OUR PRIORITY.
            </h2>
          </div>

          <a
            href="#services"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:border-[#F21D2D] hover:bg-[#202020]"
          >
            <span>Explore Services</span>
            <ArrowRight className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
          </a>
        </div>

        {/* Content & Editorial Visual Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-[#D4D4D4] sm:text-lg">
              UST Travels is a tours and travels service based in Chennai, committed to making
              journeys comfortable and convenient. Whether you are planning a city trip, group
              outing, corporate travel or airport transfer, we are here to help you plan your
              journey.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#171717] p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                  <MapPin className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                  <span>Based in Chennai</span>
                </div>
                <p className="text-sm leading-relaxed text-[#A5A5A5]">
                  Serving local Chennai travel and outstation enquiries across Tamil Nadu and South
                  India.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#171717] p-5">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-[#F21D2D]"
                  />
                  <span>{SITE_CONFIG.availability} Availability</span>
                </div>
                <p className="text-sm leading-relaxed text-[#A5A5A5]">
                  Round-the-clock assistance for airport pickups, city plans, and custom group
                  enquiries.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#booking"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#F21D2D] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d61625]"
              >
                <span>Plan Your Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-white/35 hover:bg-[#171717]"
              >
                Contact Details
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">
              <img
                src="/images/about-journey.jpg"
                alt="Scenic South Indian coastal highway at dusk overlooking misty hills and calm sea"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
