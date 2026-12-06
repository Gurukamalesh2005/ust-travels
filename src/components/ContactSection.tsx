import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

const MAPPEDU_CHENNAI_COORDS: [number, number] = [12.9055, 80.1455];

export function ContactSection() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const container = mapRef.current;
    if (!container || leafletRef.current) return;

    const map = L.map(container, {
      center: MAPPEDU_CHENNAI_COORDS,
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const markerIcon = L.divIcon({
      className: 'ust-office-marker',
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      html: '<span style="display:block;width:20px;height:20px;border-radius:9999px;background:#F21D2D;border:3px solid #FFFFFF;box-shadow:0 0 0 6px rgba(242,29,45,0.28);"></span>',
    });

    const marker = L.marker(MAPPEDU_CHENNAI_COORDS, {
      icon: markerIcon,
      title: 'UST TRAVELS — Mappedu Puthur, Chennai',
    }).addTo(map);

    marker.bindTooltip('UST TRAVELS · Chennai', {
      permanent: true,
      direction: 'top',
      offset: [0, -14],
      className: 'ust-map-label ust-map-label-active',
    });

    leafletRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      leafletRef.current = null;
    };
  }, []);

  const primaryWaUrl = buildWhatsAppUrl(
    'Hello UST Travels, I would like to connect regarding a travel enquiry.',
    SITE_CONFIG.primaryWhatsAppNumber,
  );
  const secondaryWaUrl = buildWhatsAppUrl(
    'Hello UST Travels, I would like to connect regarding a travel enquiry.',
    SITE_CONFIG.secondaryWhatsAppNumber,
  );

  return (
    <section
      id="contact"
      className="border-t border-white/5 bg-[#080808] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mb-10 sm:mb-12">
          <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#F21D2D] uppercase">
            Get In Touch
          </p>
          <h2 className="font-display text-[clamp(1.65rem,5.5vw,2.25rem)] font-bold tracking-[-0.02em] text-white sm:text-4xl">
            CONTACT UST TRAVELS
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Company Details Card */}
          <div className="min-w-0 rounded-2xl border border-white/12 bg-[#171717] p-5 sm:p-8 lg:col-span-6">
            <div className="border-b border-white/10 pb-5">
              <h3 className="font-display text-xl font-bold text-white">
                {SITE_CONFIG.companyName} — {SITE_CONFIG.companySubtitle}
              </h3>
              <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#F21D2D] uppercase">
                {SITE_CONFIG.tagline}
              </p>
            </div>

            <dl className="mt-6 space-y-5">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#202020]">
                  <MapPin className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wide text-[#A5A5A5] uppercase">
                    Office Address
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white">
                    {SITE_CONFIG.address}
                  </dd>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#202020]">
                  <Phone className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wide text-[#A5A5A5] uppercase">
                    Phone
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium text-white">
                    <a
                      href={`tel:${SITE_CONFIG.primaryPhoneTel}`}
                      className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#F21D2D]"
                    >
                      {SITE_CONFIG.primaryPhoneDisplay}
                    </a>
                    <a
                      href={`tel:${SITE_CONFIG.secondaryPhoneTel}`}
                      className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-[#F21D2D]"
                    >
                      {SITE_CONFIG.secondaryPhoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#202020]">
                  <Mail className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wide text-[#A5A5A5] uppercase">
                    Email
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="inline-flex min-h-[44px] items-center break-all transition-colors duration-200 hover:text-[#F21D2D]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </div>

              {/* Service Availability */}
              <div className="flex items-start gap-4">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#202020]">
                  <Clock className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium tracking-wide text-[#A5A5A5] uppercase">
                    Service Availability
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white">
                    {SITE_CONFIG.availability}
                  </dd>
                </div>
              </div>
            </dl>

            {/* WhatsApp Enquiry Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={primaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#F21D2D] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d61625]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {SITE_CONFIG.primaryPhoneDisplay}</span>
              </a>
              <a
                href={secondaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#202020] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-[#282828]"
              >
                <MessageCircle className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                <span>WhatsApp {SITE_CONFIG.secondaryPhoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Chennai Location Map Panel */}
          <div className="relative isolate flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#171717] lg:col-span-6">
            <div className="relative z-0 h-[320px] flex-1 bg-[#0c0c0c] sm:h-[380px]">
              <div
                ref={mapRef}
                aria-label="Map showing UST Travels location area in Mappedu Puthur, Chennai 600126"
                className="ust-dark-tiles h-full w-full"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#171717] px-5 py-4 sm:px-6">
              <div>
                <p className="text-sm font-semibold text-white">Mappedu Puthur, Chennai – 600126</p>
                <p className="text-xs text-[#A5A5A5]">Tamil Nadu, India</p>
              </div>

              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#202020] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#F21D2D] hover:text-white sm:w-auto"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#F21D2D]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
