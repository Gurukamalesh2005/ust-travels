export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: 'calendar' | 'comfort' | 'group' | 'clipboard' | 'heart' | 'clock';
}

export const BENEFITS: BenefitItem[] = [
  {
    id: 'planning',
    title: 'Convenient Travel Planning',
    description:
      'Flexible trip coordination tailored around your schedule, pick-up point, and preferred South India destinations.',
    icon: 'calendar',
  },
  {
    id: 'comfortable',
    title: 'Comfortable Journeys',
    description:
      'Focus on relaxed, smooth travel experiences for short city rides, airport transfers, and outstation trips.',
    icon: 'comfort',
  },
  {
    id: 'group-corporate',
    title: 'Group and Corporate Travel Support',
    description:
      'Dedicated coordination for family group outings, team offsites, and corporate travel requirements.',
    icon: 'group',
  },
  {
    id: 'easy-enquiry',
    title: 'Easy Booking Enquiries',
    description:
      'Quick enquiry submission via our online form or direct WhatsApp assistance with clear communication.',
    icon: 'clipboard',
  },
  {
    id: 'customer-focused',
    title: 'Customer-focused Service',
    description:
      'Attentive, respectful support from first enquiry to destination drop-off so your travel plans stay effortless.',
    icon: 'heart',
  },
  {
    id: 'availability',
    title: '24×7 Service Availability',
    description:
      'Round-the-clock availability for early-morning airport pickups, late-night arrivals, and urgent travel enquiries.',
    icon: 'clock',
  },
];
