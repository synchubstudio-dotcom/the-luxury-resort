import { assets } from './assets';
export const villas = [
  { title: 'Overwater Villas', eyebrow: 'ABOVE THE LAGOON', text: 'A private horizon, suspended over the luminous Indian Ocean.', image: assets.waterVilla, href: '/villas#overwater' },
  { title: 'Beach Villas', eyebrow: 'BAREFOOT SECLUSION', text: 'A quiet sanctuary hidden between palms and powder-soft sand.', image: assets.beachVilla, href: '/villas#beach' },
  { title: 'Presidential Suite', eyebrow: 'THE ART OF ARRIVAL', text: 'An island within the island, made for a life without limits.', image: assets.presidential, href: '/villas#presidential' },
  { title: 'Private Pool Villas', eyebrow: 'YOUR OWN BLUE', text: 'Open-air living, a secluded pool and the sea just beyond.', image: assets.poolVilla, href: '/villas#pool' },
];
export const hotspots = [
  { name: 'The Lagoon Villas', description: 'Overwater sanctuaries with uninterrupted views across the house reef.', position: [-2.2, 0.2, 0.6] as [number, number, number] },
  { name: 'Aurelia House', description: 'The island’s gathering place for thoughtful, ocean-led dining.', position: [0.65, 0.35, -0.55] as [number, number, number] },
  { name: 'Wellness Pavilion', description: 'A restorative retreat tucked into the quiet of the palms.', position: [1.5, 0.2, 1.2] as [number, number, number] },
];
export const destinations = {
  villas: { eyebrow: 'STAY A LITTLE LONGER', title: 'A sanctuary of your own.', intro: 'Each residence is a private expression of island living. Thoughtfully designed to open to the ocean, the garden, or both.', image: assets.waterVilla },
  experiences: { eyebrow: 'FOLLOW YOUR CURIOSITY', title: 'Days without a script.', intro: 'From the stillness beneath the surface to the warmth of a table shared at dusk, discover the island at your own pace.', image: assets.islandSunset },
  dining: { eyebrow: 'A TASTE OF THE ISLAND', title: 'Gather around the extraordinary.', intro: 'Seasonal ingredients, thoughtful craft and the ever-changing ocean set the scene for every meal.', image: assets.overwaterDining },
  wellness: { eyebrow: 'RETURN TO YOURSELF', title: 'Find your own stillness.', intro: 'Ancient rituals and modern science come together in a sanctuary shaped by the rhythm of the sea.', image: assets.spa },
  discover: { eyebrow: '36° NORTH OF THE EVERYDAY', title: 'A world unto itself.', intro: 'A living island surrounded by a turquoise atoll. Explore its hidden coves, vibrant reef and places to simply be.', image: assets.masterAerial },
  contact: { eyebrow: 'WE’RE HERE TO HELP', title: 'Begin with a conversation.', intro: 'Our island hosts would be delighted to help you plan a stay shaped around you.', image: assets.islandAngle },
} as const;
