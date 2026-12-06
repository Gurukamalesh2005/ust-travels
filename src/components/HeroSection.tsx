import { type FormEvent, useState } from 'react';
import { ArrowRight, Calendar, MapPin, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { BookingPrefill } from '../types/booking';

interface HeroSectionProps {
  onHeroEnquiry: (prefill: Omit<BookingPrefill, 'updatedAt'>) => void;
}

export function HeroSection({ onHeroEnquiry }: HeroSectionProps) {
  const [pickupLocation, setPickupLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [destination, setDestination] = useState('');
  const [dropOffDate, setDropOffDate] = useState('');

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onHeroEnquiry({
      pickupLocation: pickupLocation.trim(),
      travelDate: pickupDate,
      destination: destination.trim(),
      dropOffDate,
    });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[680px] w-full flex-col justify-end overflow-hidden bg-[#080808] pt-28 pb-10 lg:h-[88vh] lg:min-h-[680px] lg:max-h-[900px] lg:pb-12"
    >
      {/* Full-width cinematic car background (User's actual car photograph) */}
      <img
        src="/images/hero-car.jpg"
        alt="UST Travels luxury white sedan set against a crimson evening skyline"
        fetchPriority="high"
        decoding="sync"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[62%_center] lg:object-center"
      />

      {/* Multi-stop dark overlays preserving text contrast while showcasing the car */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/58 to-[#080808]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080808]/70 via-transparent to-[#080808]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Hero Headline Block — Left aligned matching Dubai reference */}
        <div className="max-w-2xl pb-8 sm:pb-10 lg:pb-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#171717]/85 px-4 py-1.5 backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-[#F21D2D]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.14em] text-white/90 uppercase">
              {SITE_CONFIG.heroBadge}
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[4rem]">
            UNLEASH YOUR
            <br />
            JOURNEY.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D4D4D4] sm:text-base lg:text-lg">
            {SITE_CONFIG.heroDescription}
          </p>
        </div>

        {/* Bottom Floating Booking Enquiry Panel — Matching Dubai reference */}
        <form
          onSubmit={handleSubmit}
          aria-label="Quick journey enquiry"
          className="rounded-2xl border border-white/12 bg-[#141414]/90 p-4 shadow-2xl backdrop-blur-md sm:p-5"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_0.82fr_1fr_0.82fr_auto] lg:items-end lg:gap-3.5">
            {/* Pick-up Location */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="hero-pickup-location"
                className="text-xs font-medium text-[#A5A5A5]"
              >
                Pick-up Location
              </label>
              <div className="relative flex items-center">
                <MapPin
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A5A5A5]"
                  aria-hidden="true"
                />
                <input
                  id="hero-pickup-location"
                  name="pickupLocation"
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  placeholder="Chennai / Airport / City"
                  list="hero-locations-list"
                  className="min-h-[48px] w-full rounded-xl border border-white/10 bg-[#202020]/90 pr-3 pl-10 text-sm text-white placeholder:text-[#787878] transition-colors duration-200 hover:border-white/25 focus:border-[#F21D2D] focus:outline-none"
                />
              </div>
            </div>

            {/* Pick-up Date */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="hero-pickup-date"
                className="text-xs font-medium text-[#A5A5A5]"
              >
                Pick-up Date
              </label>
              <div className="relative flex items-center">
                <Calendar
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A5A5A5]"
                  aria-hidden="true"
                />
                <input
                  id="hero-pickup-date"
                  name="pickupDate"
                  type="date"
                  min={todayStr}
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-white/10 bg-[#202020]/90 pr-3 pl-10 text-sm text-white transition-colors duration-200 hover:border-white/25 focus:border-[#F21D2D] focus:outline-none"
                />
              </div>
            </div>

            {/* Drop-off Location / Destination */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="hero-dropoff-location"
                className="text-xs font-medium text-[#A5A5A5]"
              >
                Drop-off Location / Destination
              </label>
              <div className="relative flex items-center">
                <MapPin
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A5A5A5]"
                  aria-hidden="true"
                />
                <input
                  id="hero-dropoff-location"
                  name="destination"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Pondicherry, Ooty, Bangalore..."
                  list="hero-locations-list"
                  className="min-h-[48px] w-full rounded-xl border border-white/10 bg-[#202020]/90 pr-3 pl-10 text-sm text-white placeholder:text-[#787878] transition-colors duration-200 hover:border-white/25 focus:border-[#F21D2D] focus:outline-none"
                />
              </div>
            </div>

            {/* Drop-off Date */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="hero-dropoff-date"
                className="text-xs font-medium text-[#A5A5A5]"
              >
                Drop-off Date
              </label>
              <div className="relative flex items-center">
                <Calendar
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A5A5A5]"
                  aria-hidden="true"
                />
                <input
                  id="hero-dropoff-date"
                  name="dropOffDate"
                  type="date"
                  min={pickupDate || todayStr}
                  value={dropOffDate}
                  onChange={(e) => setDropOffDate(e.target.value)}
                  className="min-h-[48px] w-full rounded-xl border border-white/10 bg-[#202020]/90 pr-3 pl-10 text-sm text-white transition-colors duration-200 hover:border-white/25 focus:border-[#F21D2D] focus:outline-none"
                />
              </div>
            </div>

            {/* Primary CTA Button */}
            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F21D2D] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#d61625] sm:col-span-2 lg:col-span-1 lg:w-auto"
            >
              <span>FIND A VEHICLE</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <datalist id="hero-locations-list">
            <option value="Chennai" />
            <option value="Chennai International Airport (MAA)" />
            <option value="Mahabalipuram" />
            <option value="Pondicherry" />
            <option value="Bangalore" />
            <option value="Ooty" />
            <option value="Kodaikanal" />
          </datalist>
        </form>
      </div>
    </section>
  );
}
