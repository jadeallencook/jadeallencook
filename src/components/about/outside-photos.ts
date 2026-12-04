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
    file: 'jade-allen-cook-selfie-boat-in-field.png',
    alt: 'Jade in sunglasses and a black embroidered shirt, taking a selfie while sitting on an old abandoned boat in a green field.',
    caption: 'An old boat in the middle of a field',
  },
  {
    file: 'jade-allen-cook-selfie-camping-tent.png',
    alt: 'Jade lying in a sleeping bag in a tent, with his dog Dilla resting on his chest.',
    caption: 'Camping with Dilla',
  },
  {
    file: 'jade-allen-cook-selfie-fire-birthday.png',
    alt: 'Jade at night in a cowboy hat and an embroidered shirt, blowing out candles on a cake as a cloud of flour and a ball of flame fill the frame.',
    caption: 'Blowing out candles, the hard way',
  },
  {
    file: 'randy-lee-shoot.jpeg',
    alt: 'Two people laughing on stools in a studio, seen from behind a camera whose screen shows the same shot.',
    caption: 'Behind the camera on a shoot',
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
