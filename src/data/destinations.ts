export interface DestinationPoint {
  id: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  shortTag: string;
  description: string;
}

export const DESTINATIONS: DestinationPoint[] = [
  {
    id: 'chennai',
    name: 'Chennai',
    region: 'Tamil Nadu',
    lat: 13.0827,
    lng: 80.2707,
    shortTag: 'Home Base · Coastal Hub',
    description:
      'Our base in Tamil Nadu’s capital. Plan city sightseeing, corporate commutes, or airport transfers with convenient local pickup.',
  },
  {
    id: 'mahabalipuram',
    name: 'Mahabalipuram',
    region: 'Tamil Nadu',
    lat: 12.6208,
    lng: 80.1945,
    shortTag: 'Heritage Coastline',
    description:
      'Scenic East Coast Road getaway known for ancient rock-cut temples, shore monuments, and relaxed coastal day trips.',
  },
  {
    id: 'pondicherry',
    name: 'Pondicherry',
    region: 'Puducherry',
    lat: 11.9416,
    lng: 79.8083,
    shortTag: 'French Quarter & Coast',
    description:
      'Charming seaside town featuring tree-lined boulevards, waterfront promenades, and peaceful weekend escapes.',
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    region: 'Karnataka',
    lat: 12.9716,
    lng: 77.5946,
    shortTag: 'Tech & Business Hub',
    description:
      'Interstate corporate travel, business meetings, and family visits connecting Tamil Nadu and Karnataka comfortably.',
  },
  {
    id: 'ooty',
    name: 'Ooty',
    region: 'Nilgiris, Tamil Nadu',
    lat: 11.4102,
    lng: 76.695,
    shortTag: 'Nilgiri Hill Station',
    description:
      'Cool mountain retreat nestled in the Nilgiris with lush tea estates, botanical gardens, and scenic hill viewpoints.',
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    region: 'Dindigul, Tamil Nadu',
    lat: 10.2381,
    lng: 77.4892,
    shortTag: 'Misty Hill Escape',
    description:
      'Tranquil Western Ghats hill destination famous for star-shaped lakes, misty valleys, and forest viewpoints.',
  },
];
