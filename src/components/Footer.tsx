import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SERVICES } from '../data/services';
import { DEFAULT_BOOK_NOW_WHATSAPP_URL, SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808] pt-14 pb-8 sm:pt-16 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12">
          {/* Brand Text Only — No Logo */}
          <div className="lg:col-span-4">
            <p className="font-display text-2xl font-bold tracking-tight text-white">
              {SITE_CONFIG.companyName}
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#F21D2D] uppercase">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A5A5A5]">
              Tours and travels service based in Chennai, Tamil Nadu, helping passengers plan
              comfortable city trips, corporate outings, group tours, and 24×7 airport transfers.
            </p>

            <a
              href={DEFAULT_BOOK_NOW_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F21D2D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d61625] sm:min-h-[44px] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book Now on WhatsApp</span>
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5A5A5]">
              <li>
                <a href="#home" className="transition-colors duration-200 hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors duration-200 hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors duration-200 hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#destinations"
                  className="transition-colors duration-200 hover:text-white"
                >
                  Destinations
                </a>
              </li>
              <li>
                <a href="#booking" className="transition-colors duration-200 hover:text-white">
                  Booking Enquiry
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors duration-200 hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A5A5A5]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition-colors duration-200 hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#A5A5A5]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F21D2D]" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F21D2D]" aria-hidden="true" />
                <span className="flex flex-wrap gap-x-3 gap-y-1">
                  <a
                    href={`tel:${SITE_CONFIG.primaryPhoneTel}`}
                    className="text-white transition-colors duration-200 hover:text-[#F21D2D]"
                  >
                    {SITE_CONFIG.primaryPhoneDisplay}
                  </a>
                  <span aria-hidden="true">/</span>
                  <a
                    href={`tel:${SITE_CONFIG.secondaryPhoneTel}`}
                    className="text-white transition-colors duration-200 hover:text-[#F21D2D]"
                  >
                    {SITE_CONFIG.secondaryPhoneDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F21D2D]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="break-all text-white transition-colors duration-200 hover:text-[#F21D2D]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A5A5A5] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} UST Travels. All rights reserved.</p>
          <p>Chennai, Tamil Nadu, India · Service Availability: {SITE_CONFIG.availability}</p>
        </div>
      </div>
    </footer>
  );
}
