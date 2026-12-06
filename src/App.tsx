import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingEnquirySection } from './components/BookingEnquirySection';
import { ContactSection } from './components/ContactSection';
import { DestinationsMapSection } from './components/DestinationsMapSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { BookingPrefill } from './types/booking';

export function App() {
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  const scrollToBooking = useCallback(() => {
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  const handleHeroEnquiry = useCallback(
    (prefill: Omit<BookingPrefill, 'updatedAt'>) => {
      setBookingPrefill({ ...prefill, updatedAt: Date.now() });
      scrollToBooking();
    },
    [scrollToBooking],
  );

  const handleSelectService = useCallback(
    (serviceLabel: string) => {
      setBookingPrefill({
        serviceType: serviceLabel,
        updatedAt: Date.now(),
      });
      scrollToBooking();
    },
    [scrollToBooking],
  );

  const handleSelectDestination = useCallback(
    (destinationName: string) => {
      setBookingPrefill({
        destination: destinationName,
        updatedAt: Date.now(),
      });
      scrollToBooking();
    },
    [scrollToBooking],
  );

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <a
        href="#main-content"
        className="visually-hidden fixed top-4 left-4 z-[60] rounded-full bg-[#F21D2D] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Skip to main content
      </a>

      {/* 1. Header and Navigation */}
      <Header />

      <main id="main-content" tabIndex={-1}>
        {/* 2. Hero Section */}
        <HeroSection onHeroEnquiry={handleHeroEnquiry} />

        {/* 3. About UST Travels */}
        <AboutSection />

        {/* 4. Our Services */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 5. Interactive Destinations Map */}
        <DestinationsMapSection onSelectDestination={handleSelectDestination} />

        {/* 6. Why Choose UST Travels */}
        <WhyChooseSection />

        {/* 7. Booking Enquiry */}
        <BookingEnquirySection prefill={bookingPrefill} />

        {/* 8. Contact */}
        <ContactSection />
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}

export default App;
