export const SITE_CONFIG = {
  companyName: 'UST TRAVELS',
  companySubtitle: 'Tours and Travels',
  tagline: 'UNLEASH YOUR JOURNEY.',
  heroBadge: 'YOUR TRUSTED TRAVEL PARTNER',
  heroDescription:
    'Travel comfortably, explore new destinations and experience convenient journeys with UST Travels.',
  address:
    'No. 42, VSJ Nagar, 8th Cross Street, Mappedu Puthur, Chennai – 600126, Tamil Nadu, India.',
  primaryPhoneDisplay: '9159150915',
  primaryPhoneTel: '+919159150915',
  primaryWhatsAppNumber: '919159150915',
  secondaryPhoneDisplay: '9524159595',
  secondaryPhoneTel: '+919524159595',
  secondaryWhatsAppNumber: '919524159595',
  email: 'udhaykumar66@gmail.com',
  availability: '24×7',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+42,+VSJ+Nagar,+8th+Cross+Street,+Mappedu+Puthur,+Chennai+600126,+Tamil+Nadu,+India',
} as const;

export function buildWhatsAppUrl(
  message: string,
  number: string = SITE_CONFIG.primaryWhatsAppNumber,
): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const DIRECT_WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.primaryWhatsAppNumber}`;

export const DEFAULT_BOOK_NOW_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello UST Travels, I would like to enquire about booking a travel journey.',
);
