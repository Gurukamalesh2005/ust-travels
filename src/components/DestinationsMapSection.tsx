import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { ArrowRight, Compass, MapPin, MessageCircle } from 'lucide-react';
import { DESTINATIONS, type DestinationPoint } from '../data/destinations';
import { buildWhatsAppUrl } from '../data/siteConfig';
import { Reveal } from './Reveal';

interface DestinationsMapSectionProps {
  onSelectDestination: (destinationName: string) => void;
}

const SOUTH_INDIA_CENTER: [number, number] = [11.75, 78.65];

function createMarkerIcon(isActive: boolean, isOrigin: boolean) {
  const size = isActive ? 22 : isOrigin ? 16 : 14;
  const ring = isActive
    ? 'box-shadow: 0 0 0 6px rgba(242, 29, 45, 0.28), 0 0 18px rgba(242, 29, 45, 0.7);'
    : 'box-shadow: 0 0 0 3px rgba(242, 29, 45, 0.18);';

  return L.divIcon({
    className: 'ust-custom-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<span style="display:block;width:${size}px;height:${size}px;border-radius:9999px;background:${
      isActive ? '#F21D2D' : isOrigin ? '#FFFFFF' : '#F21D2D'
    };border:2.5px solid ${
      isActive ? '#FFFFFF' : '#080808'
    };${ring}cursor:pointer;"></span>`,
  });
}

export function DestinationsMapSection({
  onSelectDestination,
}: DestinationsMapSectionProps) {
  const [selectedId, setSelectedId] = useState<string>('chennai');
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const linesRef = useRef<Map<string, L.Polyline>>(new Map());

  const selectedDestination: DestinationPoint =
    DESTINATIONS.find((d) => d.id === selectedId) ?? DESTINATIONS[0];

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: SOUTH_INDIA_CENTER,
      zoom: 7,
      minZoom: 6,
      maxZoom: 11,
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });

    // OpenStreetMap tiles styled into dark charcoal mode via CSS filter (no API key watermark)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const chennaiOrigin = DESTINATIONS[0];

    // Subtle visual connecting lines between Chennai and South India destinations
    DESTINATIONS.slice(1).forEach((dest) => {
      const polyline = L.polyline(
        [
          [chennaiOrigin.lat, chennaiOrigin.lng],
          [dest.lat, dest.lng],
        ],
        {
          color: '#F21D2D',
          weight: 1.5,
          opacity: 0.35,
          dashArray: '5 7',
          interactive: false,
        },
      ).addTo(map);
      linesRef.current.set(dest.id, polyline);
    });

    // Interactive destination markers
    DESTINATIONS.forEach((dest) => {
      const marker = L.marker([dest.lat, dest.lng], {
        icon: createMarkerIcon(dest.id === 'chennai', dest.id === 'chennai'),
        title: dest.name,
        keyboard: true,
      }).addTo(map);

      const isCoastalEast =
        dest.id === 'chennai' ||
        dest.id === 'mahabalipuram' ||
        dest.id === 'pondicherry';

      marker.bindTooltip(dest.name, {
        permanent: true,
        direction: isCoastalEast ? 'left' : 'top',
        offset: isCoastalEast ? [-12, 0] : [0, -10],
        className:
          dest.id === 'chennai'
            ? 'ust-map-label ust-map-label-active'
            : 'ust-map-label',
      });

      marker.on('click', () => {
        setSelectedId(dest.id);
      });

      markersRef.current.set(dest.id, marker);
    });

    // Fit all 6 destinations comfortably with responsive padding so labels never clip
    const bounds = L.latLngBounds(DESTINATIONS.map((d) => [d.lat, d.lng]));
    const isNarrow = container.clientWidth < 640;
    map.fitBounds(bounds, {
      paddingTopLeft: isNarrow ? [48, 36] : [70, 56],
      paddingBottomRight: isNarrow ? [24, 36] : [64, 56],
    });

    mapInstanceRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current.clear();
      linesRef.current.clear();
    };
  }, []);

  // Sync active marker visuals, labels, and connector highlight when selection changes
  useEffect(() => {
    DESTINATIONS.forEach((dest) => {
      const marker = markersRef.current.get(dest.id);
      if (marker) {
        const isActive = dest.id === selectedId;
        marker.setIcon(createMarkerIcon(isActive, dest.id === 'chennai'));

        const tooltip = marker.getTooltip();
        const tooltipEl = tooltip?.getElement();
        if (tooltipEl) {
          tooltipEl.classList.toggle('ust-map-label-active', isActive);
        }
      }

      const line = linesRef.current.get(dest.id);
      if (line) {
        const isActive = dest.id === selectedId;
        line.setStyle({
          opacity: isActive ? 0.85 : 0.3,
          weight: isActive ? 2.2 : 1.5,
        });
      }
    });
  }, [selectedId]);

  const handleSelectDestinationTab = (dest: DestinationPoint) => {
    setSelectedId(dest.id);
    const map = mapInstanceRef.current;
    if (map) {
      map.panTo([dest.lat, dest.lng], { animate: false });
    }
  };

  const whatsappDestUrl = buildWhatsAppUrl(
    `Hello UST Travels, I would like to enquire about a journey to ${selectedDestination.name}.`,
  );

  return (
    <section
      id="destinations"
      className="border-t border-white/5 bg-[#080808] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <Reveal className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#F21D2D] uppercase">
              South India Travel Map
            </p>
            <h2 className="font-display text-[clamp(1.65rem,5.5vw,2.25rem)] font-bold tracking-[-0.02em] text-white sm:text-4xl">
              EXPLORE DESTINATIONS
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
            Select a destination marker on the interactive map to view details and send an
            enquiry for your custom trip across South India.
          </p>
        </Reveal>

        {/* Accessible Destination Selector Strip (Desktop & Mobile) */}
        <div
          role="tablist"
          aria-label="South India destinations"
          className="mb-6 flex flex-wrap gap-2"
        >
          {DESTINATIONS.map((dest) => {
            const isSelected = dest.id === selectedId;
            return (
              <button
                key={dest.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectDestinationTab(dest)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-200 sm:px-4 sm:text-sm ${
                  isSelected
                    ? 'border-[#F21D2D] bg-[#F21D2D] text-white'
                    : 'border-white/12 bg-[#171717] text-[#D4D4D4] hover:border-white/30 hover:text-white'
                }`}
              >
                <MapPin
                  className={`h-3.5 w-3.5 ${isSelected ? 'text-white' : 'text-[#F21D2D]'}`}
                  aria-hidden="true"
                />
                <span>{dest.name}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Map Container + Floating/Docked Info Panel */}
        <div className="relative isolate overflow-hidden rounded-2xl border border-white/12 bg-[#111111]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Map Canvas — Primary Visual Element */}
            <div className="relative z-0 h-[320px] sm:h-[420px] lg:col-span-8 lg:h-[540px]">
              <div
                ref={mapContainerRef}
                aria-label="Interactive dark map of South India showing Chennai, Mahabalipuram, Pondicherry, Bangalore, Ooty, and Kodaikanal"
                className="ust-dark-tiles h-full w-full bg-[#0c0c0c]"
              />

              {/* Subtle Top-Left Legend Badge */}
              <div className="pointer-events-none absolute top-4 right-4 z-[400] hidden items-center gap-2 rounded-full border border-white/12 bg-[#141414]/90 px-3.5 py-1.5 text-xs text-[#D4D4D4] backdrop-blur-sm sm:inline-flex">
                <Compass className="h-3.5 w-3.5 text-[#F21D2D]" aria-hidden="true" />
                <span>Click any red marker to inspect destination</span>
              </div>
            </div>

            {/* Destination Information Panel */}
            <aside
              aria-live="polite"
              className="flex min-w-0 flex-col justify-between border-t border-white/10 bg-[#171717] p-5 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#F21D2D]/40 bg-[#F21D2D]/10 px-3 py-1 text-xs font-semibold text-[#F21D2D]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#F21D2D]"
                    />
                    {selectedDestination.region}
                  </span>
                  <span className="text-xs font-medium text-[#A5A5A5]">
                    {selectedDestination.shortTag}
                  </span>
                </div>

                <h3 className="font-display text-[clamp(1.35rem,4.5vw,1.875rem)] font-bold text-white sm:text-3xl">
                  {selectedDestination.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
                  {selectedDestination.description}
                </p>

                <div className="mt-6 rounded-xl border border-white/8 bg-[#202020] p-4">
                  <p className="text-xs leading-relaxed text-[#A5A5A5]">
                    Custom enquiry-based travel planning from Chennai and surrounding areas. Share
                    your dates and passenger count to receive assistance.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => onSelectDestination(selectedDestination.name)}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F21D2D] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d61625]"
                >
                  <span>Enquire for {selectedDestination.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={whatsappDestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#202020] px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:border-white/30 hover:bg-[#282828]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
