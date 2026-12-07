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
          <div className="mb-2.5 inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-[#F21D2D]" />
            <p className="text-xs font-semibold tracking-[0.16em] text-white/90 uppercase">
              Why Choose UST?
            </p>
          </div>
          <h2
            aria-label="More Than a Journey."
            className="font-display text-[clamp(1.75rem,6vw,2.45rem)] font-bold tracking-[-0.02em] text-white sm:text-4xl"
          >
            {(['More', 'Than', 'a', 'Journey.'] as const).map((word, idx) => (
              <span key={word} aria-hidden="true" className="stagger-word-mask mr-[0.26em] last:mr-0">
                <span
                  style={{ transitionDelay: `${idx * 95}ms` }}
                  className={`stagger-word ${word === 'Journey.' ? 'text-[#F21D2D]' : ''}`}
                >
                  {word}
                </span>
              </span>
            ))}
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
                className="card-3d-hover w-full rounded-2xl border border-white/10 bg-[#171717] p-5 hover:border-white/25 sm:p-6"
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
