export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  enquiryLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'corporate-outings',
    title: 'Corporate Outings',
    description:
      'Well-coordinated travel arrangements for team offsites, executive commutes, client visits, and business gatherings.',
    image: '/images/service-corporate.jpg',
    imageAlt: 'Modern illuminated glass business district at dusk representing corporate outings',
    enquiryLabel: 'Corporate Outings',
  },
  {
    id: 'group-tours',
    title: 'Group Tours',
    description:
      'Comfortable group travel planning for family vacations, temple circuits, friends getaways, and outstation trips.',
    image: '/images/service-group.jpg',
    imageAlt: 'Winding misty mountain road through South Indian tea hills representing group tours',
    enquiryLabel: 'Group Tours',
  },
  {
    id: 'city-tours',
    title: 'City Tours',
    description:
      'Convenient local sightseeing and day-long city travel across Chennai landmarks, beaches, and cultural spots.',
    image: '/images/service-city.jpg',
    imageAlt: 'Illuminated coastal city boulevard and evening skyline representing Chennai city tours',
    enquiryLabel: 'City Tours',
  },
  {
    id: 'airport-pickup',
    title: 'Airport Pickup',
    description:
      'Punctual airport pick-up and drop-off assistance designed for smooth arrivals and stress-free departures.',
    image: '/images/service-airport.jpg',
    imageAlt: 'Modern international airport terminal arrival canopy at night representing airport pickup',
    enquiryLabel: 'Airport Pickup',
  },
];
