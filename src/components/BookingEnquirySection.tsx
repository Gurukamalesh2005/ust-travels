import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import type { BookingPrefill } from '../types/booking';
import { Reveal } from './Reveal';

interface BookingEnquirySectionProps {
  prefill: BookingPrefill | null;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  pickupLocation: string;
  destination: string;
  travelDate: string;
  passengers: string;
  requirements: string;
}

type RequiredFieldKey = Exclude<keyof FormValues, 'requirements'>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  phone: '',
  email: '',
  pickupLocation: '',
  destination: '',
  travelDate: '',
  passengers: '',
  requirements: '',
};

const REQUIRED_FIELDS: RequiredFieldKey[] = [
  'fullName',
  'phone',
  'email',
  'pickupLocation',
  'destination',
  'travelDate',
  'passengers',
];

function validateField(name: keyof FormValues, value: string): string {
  const trimmed = value.trim();

  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
      return '';
    case 'phone': {
      if (!trimmed) return 'Please enter your phone number.';
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) {
        return 'Enter a valid 10-digit phone number (or with country code).';
      }
      return '';
    }
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Enter an email address in the format you@example.com.';
      }
      return '';
    case 'pickupLocation':
      if (!trimmed) return 'Please enter a pick-up location.';
      return '';
    case 'destination':
      if (!trimmed) return 'Please enter your destination.';
      return '';
    case 'travelDate':
      if (!trimmed) return 'Please select your travel date.';
      return '';
    case 'passengers': {
      if (!trimmed) return 'Please enter the number of passengers.';
      const count = Number(trimmed);
      if (!Number.isInteger(count) || count < 1 || count > 200) {
        return 'Enter a valid whole number of passengers (1 or more).';
      }
      return '';
    }
    case 'requirements':
      return '';
  }
}

export function BookingEnquirySection({ prefill }: BookingEnquirySectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [formBannerError, setFormBannerError] = useState('');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copied, setCopied] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const fieldRefs = useRef<Partial<Record<keyof FormValues, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  const todayStr = new Date().toISOString().split('T')[0];

  // Apply prefill values from Hero, Services, or Interactive Map
  useEffect(() => {
    if (!prefill) return;

    setValues((prev) => {
      const notes: string[] = [];
      if (prefill.serviceType) {
        notes.push(`Service requested: ${prefill.serviceType}`);
      }
      if (prefill.dropOffDate) {
        notes.push(`Preferred return / drop-off date: ${prefill.dropOffDate}`);
      }

      const combinedRequirements =
        notes.length > 0
          ? notes.join(' | ')
          : prev.requirements;

      return {
        ...prev,
        pickupLocation: prefill.pickupLocation || prev.pickupLocation,
        destination: prefill.destination || prev.destination,
        travelDate: prefill.travelDate || prev.travelDate,
        requirements: combinedRequirements,
      };
    });

    // Clear stale error messages on prefilled fields
    setErrors((prev) => ({
      ...prev,
      pickupLocation: prefill.pickupLocation ? '' : prev.pickupLocation,
      destination: prefill.destination ? '' : prev.destination,
      travelDate: prefill.travelDate ? '' : prev.travelDate,
    }));
    setPreparedWhatsAppUrl('');
    setFormBannerError('');
  }, [prefill]);

  const handleChange = (name: keyof FormValues, rawValue: string) => {
    setValues((prev) => ({ ...prev, [name]: rawValue }));
    setFormBannerError('');

    // Clear existing field error once resolved during typing
    if (touched[name] || errors[name]) {
      const nextErr = validateField(name, rawValue);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (name: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextTouched: Partial<Record<keyof FormValues, boolean>> = {};
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    let firstInvalidField: RequiredFieldKey | null = null;

    for (const key of REQUIRED_FIELDS) {
      nextTouched[key] = true;
      const err = validateField(key, values[key]);
      if (err) {
        nextErrors[key] = err;
        if (!firstInvalidField) firstInvalidField = key;
      }
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    if (firstInvalidField) {
      setFormBannerError('Please review the highlighted fields before sending your enquiry.');
      setPreparedWhatsAppUrl('');
      setLiveAnnouncement(
        `Form validation failed. ${nextErrors[firstInvalidField] ?? 'Please check required fields.'}`,
      );
      fieldRefs.current[firstInvalidField]?.focus();
      return;
    }

    const lines = [
      'Hello UST Travels, I would like to submit a booking enquiry:',
      `• Full Name: ${values.fullName.trim()}`,
      `• Phone Number: ${values.phone.trim()}`,
      `• Email Address: ${values.email.trim()}`,
      `• Pick-up Location: ${values.pickupLocation.trim()}`,
      `• Destination: ${values.destination.trim()}`,
      `• Travel Date: ${values.travelDate}`,
      `• Number of Passengers: ${values.passengers.trim()}`,
    ];

    if (values.requirements.trim()) {
      lines.push(`• Additional Requirements: ${values.requirements.trim()}`);
    }

    const summary = lines.join('\n');
    const waUrl = buildWhatsAppUrl(summary, SITE_CONFIG.primaryWhatsAppNumber);

    setPreparedSummary(summary);
    setPreparedWhatsAppUrl(waUrl);
    setFormBannerError('');
    setCopied(false);
    setLiveAnnouncement(
      'Enquiry details validated and prepared for WhatsApp 9159150915.',
    );

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setLiveAnnouncement('Enquiry summary copied to clipboard.');
    } catch {
      setCopied(false);
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello UST Travels, I would like to enquire about planning a trip.',
    SITE_CONFIG.primaryWhatsAppNumber,
  );

  const getFieldClass = (name: keyof FormValues) => {
    const hasError = Boolean(touched[name] && errors[name]);
    return `ust-field-control min-h-[48px] w-full rounded-xl border bg-[#202020] px-4 py-3 text-white placeholder:text-[#787878] transition-colors duration-200 focus:border-[#F21D2D] focus:outline-none ${
      hasError ? 'border-[#F21D2D]' : 'border-white/12 hover:border-white/25'
    }`;
  };

  return (
    <section
      id="booking"
      className="border-t border-white/5 bg-[#080808] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Context Column */}
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-[#F21D2D] uppercase">
              Trip Enquiry
            </p>
            <h2 className="font-display text-[clamp(1.65rem,5.5vw,2.25rem)] font-bold tracking-[-0.02em] text-white sm:text-4xl">
              BOOKING ENQUIRY
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
              Share your travel schedule, pick-up point, and destination details. Submitting this
              form sends your formatted enquiry directly to our WhatsApp desk (
              {SITE_CONFIG.primaryPhoneDisplay}) for quick assistance.
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#171717] p-5 sm:mt-8 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-white">
                Prefer Direct WhatsApp?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                Start a conversation immediately with UST Travels on WhatsApp for corporate
                outings, group tours, city trips, or airport pickups.
              </p>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#202020] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#F21D2D] hover:bg-[#262626]"
              >
                <MessageCircle className="h-4 w-4 text-[#F21D2D]" aria-hidden="true" />
                <span>WhatsApp Enquiry ({SITE_CONFIG.primaryPhoneDisplay})</span>
              </a>
            </div>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={100} className="min-w-0 lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              aria-labelledby="booking-form-heading"
              className="rounded-2xl border border-white/12 bg-[#171717] p-5 sm:p-8"
            >
              <h3 id="booking-form-heading" className="sr-only">
                Booking Enquiry Form
              </h3>

              {/* Single centralized polite live region for accessibility */}
              <div aria-live="polite" className="visually-hidden">
                {liveAnnouncement}
              </div>

              {formBannerError && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-[#F21D2D]/60 bg-[#F21D2D]/10 p-4 text-sm text-white"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F21D2D]"
                    aria-hidden="true"
                  />
                  <span>{formBannerError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {/* Full Name */}
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor="enquiry-full-name" className="text-sm font-medium text-white">
                    Full Name <span className="text-[#F21D2D]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.fullName = el;
                    }}
                    id="enquiry-full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={values.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    aria-invalid={Boolean(touched.fullName && errors.fullName)}
                    aria-describedby={
                      touched.fullName && errors.fullName ? 'error-full-name' : undefined
                    }
                    placeholder="Enter your full name"
                    className={getFieldClass('fullName')}
                  />
                  {touched.fullName && errors.fullName && (
                    <p id="error-full-name" className="text-xs text-[#F21D2D]">
                      Error: {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor="enquiry-phone" className="text-sm font-medium text-white">
                    Phone Number <span className="text-[#F21D2D]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.phone = el;
                    }}
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    enterKeyHint="next"
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    aria-invalid={Boolean(touched.phone && errors.phone)}
                    aria-describedby={touched.phone && errors.phone ? 'error-phone' : undefined}
                    placeholder="e.g. 9159150915"
                    className={getFieldClass('phone')}
                  />
                  {touched.phone && errors.phone && (
                    <p id="error-phone" className="text-xs text-[#F21D2D]">
                      Error: {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="enquiry-email" className="text-sm font-medium text-white">
                    Email Address <span className="text-[#F21D2D]" aria-hidden="true">*</span>
                  </label>
                  <span id="hint-email" className="text-xs text-[#A5A5A5]">
                    Format: you@example.com
                  </span>
                  <input
                    ref={(el) => {
                      fieldRefs.current.email = el;
                    }}
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={
                      touched.email && errors.email ? 'hint-email error-email' : 'hint-email'
                    }
                    placeholder="you@example.com"
                    className={getFieldClass('email')}
                  />
                  {touched.email && errors.email && (
                    <p id="error-email" className="text-xs text-[#F21D2D]">
                      Error: {errors.email}
                    </p>
                  )}
                </div>

                {/* Pick-up Location */}
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor="enquiry-pickup" className="text-sm font-medium text-white">
                    Pick-up Location <span className="text-[#F21D2D]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.pickupLocation = el;
                    }}
                    id="enquiry-pickup"
                    name="pickupLocation"
                    type="text"
                    required
                    enterKeyHint="next"
                    list="enquiry-destinations-list"
                    value={values.pickupLocation}
                    onChange={(e) => handleChange('pickupLocation', e.target.value)}
                    onBlur={() => handleBlur('pickupLocation')}
                    aria-invalid={Boolean(touched.pickupLocation && errors.pickupLocation)}
                    aria-describedby={
                      touched.pickupLocation && errors.pickupLocation ? 'error-pickup' : undefined
                    }
                    placeholder="Chennai / Airport / Area"
                    className={getFieldClass('pickupLocation')}
                  />
                  {touched.pickupLocation && errors.pickupLocation && (
                    <p id="error-pickup" className="text-xs text-[#F21D2D]">
                      Error: {errors.pickupLocation}
                    </p>
                  )}
                </div>

                {/* Destination */}
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor="enquiry-destination" className="text-sm font-medium text-white">
                    Destination <span className="text-[#F21D2D]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.destination = el;
                    }}
                    id="enquiry-destination"
                    name="destination"
                    type="text"
                    required
                    enterKeyHint="next"
                    list="enquiry-destinations-list"
                    value={values.destination}
                    onChange={(e) => handleChange('destination', e.target.value)}
                    onBlur={() => handleBlur('destination')}
                    aria-invalid={Boolean(touched.destination && errors.destination)}
                    aria-describedby={
                      touched.destination && errors.destination ? 'error-destination' : undefined
                    }
                    placeholder="Pondicherry, Ooty, Bangalore..."
                    className={getFieldClass('destination')}
                  />
                  {touched.destination && errors.destination && (
                    <p id="error-destination" className="text-xs text-[#F21D2D]">
                      Error: {errors.destination}
                    </p>
                  )}
                </div>

                {/* Travel Date */}
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor="enquiry-date" className="text-sm font-medium text-white">
                    Travel Date <span className="text-[#F21D2D]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.travelDate = el;
                    }}
                    id="enquiry-date"
                    name="travelDate"
                    type="date"
                    min={todayStr}
                    required
                    value={values.travelDate}
                    onChange={(e) => handleChange('travelDate', e.target.value)}
                    onBlur={() => handleBlur('travelDate')}
                    aria-invalid={Boolean(touched.travelDate && errors.travelDate)}
                    aria-describedby={
                      touched.travelDate && errors.travelDate ? 'error-date' : undefined
                    }
                    className={getFieldClass('travelDate')}
                  />
                  {touched.travelDate && errors.travelDate && (
                    <p id="error-date" className="text-xs text-[#F21D2D]">
                      Error: {errors.travelDate}
                    </p>
                  )}
                </div>

                {/* Number of Passengers */}
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor="enquiry-passengers" className="text-sm font-medium text-white">
                    Number of Passengers{' '}
                    <span className="text-[#F21D2D]" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.passengers = el;
                    }}
                    id="enquiry-passengers"
                    name="passengers"
                    type="text"
                    inputMode="numeric"
                    pattern="\d+"
                    required
                    enterKeyHint="next"
                    value={values.passengers}
                    onChange={(e) => handleChange('passengers', e.target.value)}
                    onBlur={() => handleBlur('passengers')}
                    aria-invalid={Boolean(touched.passengers && errors.passengers)}
                    aria-describedby={
                      touched.passengers && errors.passengers ? 'error-passengers' : undefined
                    }
                    placeholder="e.g. 4"
                    className={getFieldClass('passengers')}
                  />
                  {touched.passengers && errors.passengers && (
                    <p id="error-passengers" className="text-xs text-[#F21D2D]">
                      Error: {errors.passengers}
                    </p>
                  )}
                </div>

                {/* Additional Requirements */}
                <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
                  <label htmlFor="enquiry-requirements" className="text-sm font-medium text-white">
                    Additional Requirements
                  </label>
                  <textarea
                    ref={(el) => {
                      fieldRefs.current.requirements = el;
                    }}
                    id="enquiry-requirements"
                    name="requirements"
                    rows={3}
                    value={values.requirements}
                    onChange={(e) => handleChange('requirements', e.target.value)}
                    placeholder="Trip type (Corporate, Group, City, Airport), return date, luggage notes, or preferred timings..."
                    className="w-full rounded-xl border border-white/12 bg-[#202020] px-4 py-3 text-white placeholder:text-[#787878] transition-colors duration-200 hover:border-white/25 focus:border-[#F21D2D] focus:outline-none"
                  />
                </div>
              </div>

              <datalist id="enquiry-destinations-list">
                <option value="Chennai" />
                <option value="Chennai International Airport (MAA)" />
                <option value="Mahabalipuram" />
                <option value="Pondicherry" />
                <option value="Bangalore" />
                <option value="Ooty" />
                <option value="Kodaikanal" />
              </datalist>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full shrink-0 whitespace-nowrap cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F21D2D] px-8 py-3 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#d61625] sm:w-auto"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>SEND ENQUIRY</span>
                </button>
                <p className="text-xs leading-relaxed text-[#A5A5A5]">
                  Opens WhatsApp (+91 {SITE_CONFIG.primaryPhoneDisplay}) with your enquiry details
                  ready to send.
                </p>
              </div>

              {/* Honest feedback panel after validation & WhatsApp handoff */}
              {preparedWhatsAppUrl && (
                <div
                  role="status"
                  className="mt-6 rounded-xl border border-white/15 bg-[#202020] p-5"
                >
                  <p className="text-sm font-semibold text-white">
                    Enquiry ready to send on WhatsApp (+91 {SITE_CONFIG.primaryPhoneDisplay})
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5A5A5]">
                    Your form details have been formatted for WhatsApp. Because this site runs as a
                    static frontend without an automated backend email or database submission
                    integration, please complete sending the message in the opened WhatsApp window
                    or use the buttons below.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={preparedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F21D2D] px-5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#d61625]"
                    >
                      <span>Open WhatsApp ({SITE_CONFIG.primaryPhoneDisplay})</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#171717] px-5 py-2 text-xs font-medium text-white transition-colors duration-200 hover:border-white/30"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#F21D2D]" aria-hidden="true" />
                          <span>Copied Summary</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#A5A5A5]" aria-hidden="true" />
                          <span>Copy Enquiry Details</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
