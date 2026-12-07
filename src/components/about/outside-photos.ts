// Photos for the /about "Outside work" grid, in display order. The first one
// gets the big tile on wide screens.
//
// Adding a photo is one line: drop the file anywhere in src/assets/ (e.g.
// src/assets/about/sunset.jpg) and add { file, alt, caption } below, with
// `file` relative to src/assets/. A typo in `file` fails the build, so a
// missing photo can't ship as a broken image.
//
// alt describes what's in the photo; caption is the short visible label.
import type { ImageMetadata } from 'astro';

export interface OutsidePhoto {
  file: string;
  alt: string;
  caption: string;
}

export const outsidePhotos: OutsidePhoto[] = [
  {
    file: 'jade-allen-cook-selfie-joshua-tree-desert.png',
    alt: 'Jade in a cream cable-knit sweater, taking a selfie in the desert at dusk, with a gravel lot, a small white house and a palm tree behind him.',
    caption: 'Joshua Tree at dusk',
  },
  {
    file: 'about/dilla-running-desert.jpg',
    alt: 'Dilla, a tan dog, running across desert sand at dusk with his mouth open.',
    caption: 'Dilla, full speed',
  },
  {
    file: 'about/dilla-desert-sneakers.jpg',
    alt: 'Looking down past Jade’s jeans and sneakers at Dilla crouched in the sand, with a desert cabin and a car behind.',
    caption: 'Joshua Tree with Dilla',
  },
  {
    file: 'about/roller-skate-sparks.jpg',
    alt: 'A roller skater crouched low on an urban street at night, sparks flying from their skates.',
    caption: 'Roller skate night',
  },
  {
    file: 'about/skater-under-freeway.jpg',
    alt: 'A skateboarder mid-kickflip under a freeway overpass at night, the board spinning below his feet.',
    caption: 'Under the freeway',
  },
  {
    file: 'about/power-lines-selfie.jpg',
    alt: 'Jade in a rust sweater taking a low-angle selfie against a blue sky crossed with power lines.',
    caption: 'West Oakland, looking up',
  },
  {
    file: 'about/puppy-dilla-train.jpg',
    alt: 'Dilla as a puppy in a blue harness, sitting on a ledge next to a passing light-rail train.',
    caption: 'Puppy Dilla',
  },
  {
    file: 'about/bodyboarding.jpg',
    alt: 'Jade in a wetsuit riding a blue bodyboard through a breaking wave.',
    caption: 'Bodyboarding',
  },
  {
    file: 'about/concert-stage.jpg',
    alt: 'A band playing on a stage lit in red and purple, a guitarist in the front of the frame.',
    caption: 'Live music nights',
  },
  {
    file: 'about/river-valley-sunset.jpg',
    alt: 'A river winding through a wooded valley at sunset, seen from a ridge between tree branches.',
    caption: 'Out in the middle of nowhere',
  },
];

// Every image under src/assets, keyed by its path relative to src/assets/.
const images = import.meta.glob<ImageMetadata>(
  '/src/assets/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true, import: 'default' }
);

export function photoImage(file: string): ImageMetadata {
  const image = images[`/src/assets/${file}`];
  if (!image) {
    throw new Error(`outside-photos.ts: no image at src/assets/${file}`);
  }
  return image;
}
