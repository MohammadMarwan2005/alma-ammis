// Everything Alma may want to change lives in this file.
// Photos: drop a file in src/assets/photos/ and add it to a gallery below.

import type { ImageMetadata } from 'astro';

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });
const img = (name: string): ImageMetadata => {
  const found = photos[`../assets/photos/${name}.jpg`];
  if (!found) throw new Error(`Missing photo: src/assets/photos/${name}.jpg`);
  return found.default;
};

export type Photo = { src: ImageMetadata; alt: string; caption: string };

export const site = {
  name: 'Alma Ammis',
  title: 'Alma Ammis · Photographer in Damascus',
  description:
    'Alma Ammis is a photographer in Damascus. The city outside, food, and the small random moments in between.',
  eyebrow: 'Photographer · Damascus',
  tagline: 'Finding light in Damascus. The city outside, food, and the small random moments in between.',
  quote: 'I see beauty before my camera does. Capturing moments is how I hold onto the world.',
  about: [
    "I'm an economics graduate who never let passion wait in the background: three intense months of photography training proved that love and discipline can share the same frame.",
    "Art, for me, isn't a hobby. It's how I translate what my eyes refuse to forget.",
  ],
  facts: ['Economics graduate', '3 months intensive photography training', 'Damascus'],
  contact: {
    heading: 'Hope to work with you soon.',
    phoneDisplay: '+963 947 207 320',
    whatsapp: '963947207320', // digits only, used for wa.me links
    email: 'aammes26@gmail.com',
    instagram: 'alma_am_20', // the line shows only when this is set
  },
  hero: { src: img('halo'), alt: 'The sun with a halo between a minaret and a church bell tower in Damascus' },
  portrait: { src: img('alma'), alt: 'Alma smiling, holding her camera' },
};

export const galleries: { id: string; title: string; note: string; photos: Photo[] }[] = [
  {
    id: 'out',
    title: 'Out',
    note: 'Damascus, out and about',
    photos: [
      { src: img('mosaic'), alt: 'Gold mosaic of a palm tree and houses on the Umayyad Mosque, minaret behind', caption: 'Umayyad Mosque · the treasury mosaic' },
      { src: img('mosque'), alt: 'Arches, columns and chandeliers inside the Umayyad Mosque', caption: 'Umayyad Mosque · prayer hall' },
      { src: img('courtyard'), alt: 'Old Damascene house courtyard with a blue fountain and arched windows', caption: 'A Damascene courtyard' },
      { src: img('marble'), alt: 'Carved marble wall above tables with blue tiles', caption: 'Carved marble, old city restaurant' },
      { src: img('window'), alt: 'Arched window in silhouette with the city outside', caption: 'Window, late afternoon' },
      { src: img('columns'), alt: 'Roman columns and carved stone with pigeons', caption: 'Roman columns · pigeons at rest' },
      { src: img('canopy'), alt: 'Wrought-iron canopy over stone steps', caption: 'Iron canopy, morning shadows' },
      { src: img('reflection'), alt: 'The sun and its reflection between two dark buildings', caption: 'Sun, twice' },
      { src: img('lamps'), alt: 'Orange sunset sky above a row of street lamps', caption: 'Street lamps at sunset' },
    ],
  },
  {
    id: 'randoms',
    title: 'Randoms',
    note: 'Small moments at home and around',
    photos: [
      { src: img('clock'), alt: 'Old alarm clock and a wooden toy car in dappled light', caption: "Eight o'clock" },
      { src: img('flowers'), alt: 'Dried roses in a paper cup with Arabic handwriting', caption: 'Flowers kept from a day out' },
      { src: img('puzzle'), alt: 'Jigsaw puzzle pieces in a strip of sunlight', caption: '500 pieces, one strip of sun' },
      { src: img('livingroom'), alt: 'Golden light on a living room with roses on a glass table', caption: 'Living room, golden hour' },
      { src: img('wedding'), alt: 'A couple holding hands beside a bouquet of peach roses', caption: 'Hands and roses' },
      { src: img('cats'), alt: 'Two cats at sunset, one resting a paw on the other', caption: 'Friends' },
    ],
  },
  {
    id: 'food',
    title: 'Food',
    note: 'Tables, trays and kitchens',
    photos: [
      { src: img('breakfast'), alt: 'Syrian breakfast tray from above with labneh, tea and bread', caption: 'Syrian breakfast' },
      { src: img('burger'), alt: 'A hand holding a plate with a burger and fries', caption: 'Burger, held up to the light' },
      { src: img('kitchen'), alt: 'Sandwiches and salad in front of a kitchen with an open fire', caption: 'Kitchen fire' },
    ],
  },
];

export const services: { title: string; text: string; image: ImageMetadata }[] = [
  { title: 'Food & menus', text: 'Cafés, restaurants, home cooks and small food brands.', image: img('breakfast') },
  { title: 'Places & venues', text: 'Old houses, guesthouses, shops and the spaces people visit.', image: img('marble') },
  { title: 'Moments & details', text: 'Engagements, family days, the small things people forget.', image: img('wedding') },
  { title: 'Prints', text: 'Damascus photographs, printed and signed.', image: img('mosaic') },
];

// "Kind words" from people who saw her work (friends, not clients — keep it honest).
// First names only, with their permission. The section hides when the list is empty.
export const testimonials: { quote: string; name: string; context?: string; photo?: Photo }[] = [
  {
    quote: 'Alma, what an artist! I love it.',
    name: 'Sidra',
    context: 'on “Hands and roses”',
    photo: { src: img('wedding'), alt: 'A couple holding hands beside a bouquet of peach roses', caption: 'Hands and roses' },
  },
  {
    quote: "I'm so happy for you. You're truly talented at this, and I know we'll see many more beautiful things from you.",
    name: 'Reema',
  },
  {
    quote: 'How are you this good at taking photos?!',
    name: 'Shaza',
  },
];
