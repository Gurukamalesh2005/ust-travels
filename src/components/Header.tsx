import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { DEFAULT_BOOK_NOW_WHATSAPP_URL, SITE_CONFIG } from '../data/siteConfig';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'destinations', label: 'Destinations', href: '#destinations' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);

      // If near the bottom of the page, mark Contact active
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveId('contact');
        return;
      }

      const scrollPos = window.scrollY + 220;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`animate-hero-header fixed inset-x-0 top-0 z-[1100] transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/10 bg-[#080808]/92 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#080808]/85 via-[#080808]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-10">
        {/* UST Travels logo & wordmark */}
        <a
          href="#home"
          aria-label="UST Travels home"
          className="inline-flex shrink-0 items-center gap-2.5 text-white transition-opacity duration-200 hover:opacity-90 lg:w-44 xl:w-52"
        >
          <svg
            width="24"
            height="14"
            viewBox="0 0 24 14"
            fill="none"
            aria-hidden="true"
            className="h-3.5 w-6 shrink-0"
          >
            <path d="M5.5 0H11.5L6.5 14H0.5L5.5 0Z" fill="#F21D2D" />
            <path d="M14.5 0H20.5L15.5 14H9.5L14.5 0Z" fill="#F21D2D" />
          </svg>
          <span className="font-display text-xs font-bold tracking-[0.22em] text-white uppercase sm:text-sm">
            {SITE_CONFIG.companyName}
          </span>
        </a>

        {/* Centered Desktop / Tablet Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#A5A5A5] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#F21D2D]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Quick Icons + Book Now (WhatsApp 9159150915) */}
        <div className="hidden md:flex items-center justify-end gap-3 md:w-auto lg:w-52 shrink-0">
          <a
            href={DEFAULT_BOOK_NOW_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp 9159150915"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors duration-200 hover:border-[#F21D2D] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`tel:${SITE_CONFIG.primaryPhoneTel}`}
            aria-label={`Call ${SITE_CONFIG.primaryPhoneDisplay}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/85 transition-colors duration-200 hover:border-[#F21D2D] hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={DEFAULT_BOOK_NOW_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 whitespace-nowrap items-center justify-center rounded-full bg-[#F21D2D] px-5 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(242,29,45,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d61625] hover:shadow-[0_8px_24px_rgba(242,29,45,0.42)]"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Right Controls: WhatsApp, Call, Book Now, Hamburger */}
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5 md:hidden">
          <a
            href={DEFAULT_BOOK_NOW_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp 9159150915"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#171717]/80 text-white/90 transition-colors duration-200 hover:border-[#F21D2D] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`tel:${SITE_CONFIG.primaryPhoneTel}`}
            aria-label={`Call ${SITE_CONFIG.primaryPhoneDisplay}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#171717]/80 text-white/90 transition-colors duration-200 hover:border-[#F21D2D] hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={DEFAULT_BOOK_NOW_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-full bg-[#F21D2D] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-[0_4px_14px_rgba(242,29,45,0.3)] transition-colors duration-200 hover:bg-[#d61625] sm:px-4"
          >
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#171717]/90 text-white transition-colors duration-200 hover:border-[#F21D2D]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-[#080808]/98 backdrop-blur-md sm:max-h-[calc(100dvh-5rem)] md:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col px-4 py-5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[48px] items-center justify-between border-b border-white/5 px-2 text-base font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#A5A5A5] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#F21D2D]"
                    />
                  )}
                </a>
              );
            })}
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={DEFAULT_BOOK_NOW_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F21D2D] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d61625]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Now on WhatsApp ({SITE_CONFIG.primaryPhoneDisplay})
              </a>
              <a
                href={`tel:${SITE_CONFIG.primaryPhoneTel}`}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#171717] px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-white/30"
              >
                <Phone className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                Call {SITE_CONFIG.primaryPhoneDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
