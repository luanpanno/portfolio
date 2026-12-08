import type { ImageLoaderProps } from 'next/image';

// The site is a static export, so the Next.js image optimizer does not run.
// In production, Netlify Image CDN resizes the images and picks the format.
const imageLoader = ({ src, width, quality }: ImageLoaderProps) => {
  if (process.env.NODE_ENV !== 'production') {
    return `${src}?w=${width}`;
  }

  const params = new URLSearchParams({
    url: src,
    w: String(width),
    q: String(quality ?? 75),
  });

  return `/.netlify/images?${params.toString()}`;
};

export default imageLoader;
