import {
  Armchair,
  CalendarCheck,
  ClipboardCheck,
  Clock,
  HeartHandshake,
  Users,
} from 'lucide-react';
import { BENEFITS, type BenefitItem } from '../data/benefits';
import { Reveal } from './Reveal';

function BenefitIcon({ icon }: { icon: BenefitItem['icon'] }) {
  const props = { className: 'h-5 w-5 text-[#F21D2D]', 'aria-hidden': true as const };
  switch (icon) {
    case 'calendar':
      return <CalendarCheck {...props} />;
    case 'comfort':
      return <Armchair {...props} />;
    case 'group':
      return <Users {...props} />;
    case 'clipboard':
      return <ClipboardCheck {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
    case 'clock':
      return <Clock {...props} />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="border-t border-white/5 bg-[#080808] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#F21D2D] uppercase">
            Why UST Travels
          </p>
          <h2 className="font-display text-[clamp(1.65rem,5.5vw,2.25rem)] font-bold tracking-[-0.02em] text-white sm:text-4xl">
            WHY CHOOSE UST TRAVELS
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
            Focused on dependable coordination, passenger comfort, and responsive enquiry support
            for every journey.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {BENEFITS.map((item, index) => (
            <Reveal key={item.id} delay={index * 60} className="flex">
              <div
                className="w-full rounded-2xl border border-white/10 bg-[#171717] p-5 transition-colors duration-200 hover:border-white/25 sm:p-6"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#202020]">
                  <BenefitIcon icon={item.icon} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
