import { ArrowRight, MessageCircle } from 'lucide-react';
import { SERVICES } from '../data/services';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (serviceLabel: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-t border-white/5 bg-[#080808] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#F21D2D] uppercase">
              What We Offer
            </p>
            <h2 className="font-display text-[clamp(1.65rem,5.5vw,2.25rem)] font-bold tracking-[-0.02em] text-white sm:text-4xl">
              OUR SERVICES
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
            Tailored travel coordination from Chennai for business schedules, family tours, local
            sightseeing, and airport transfers.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {SERVICES.map((service, index) => {
            const whatsappServiceUrl = buildWhatsAppUrl(
              `Hello UST Travels, I would like to enquire about ${service.enquiryLabel}.`,
            );

            return (
              <Reveal key={service.id} delay={index * 70} className="flex">
                <article
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171717] transition-colors duration-200 hover:border-white/25"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#202020]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.enquiryLabel)}
                      className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#202020] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#F21D2D]"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={whatsappServiceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp enquiry for ${service.title}`}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#202020] text-white/85 transition-colors duration-200 hover:border-[#F21D2D] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
