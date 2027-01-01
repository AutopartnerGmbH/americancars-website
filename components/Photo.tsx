import { availablePhotos } from '@/lib/photos';

type Props = {
  src: string;
  alt: string;
  priority?: boolean; // Bild oben auf der Seite (LCP): sofort laden
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
};

// Zeigt das Foto, falls die Datei hochgeladen ist. Externe Bilder (https://...) werden immer gezeigt.
// width/height sind nur Seitenverhältnis-Hinweise; die Darstellung bestimmt das CSS.
export default function Photo({ src, alt, priority, srcSet, sizes, width = 1200, height = 800 }: Props) {
  if (src.startsWith('http') || availablePhotos.includes(src)) {
    return (
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? { fetchPriority: 'high' as const } : {})}
      />
    );
  }
  return <span className='ph' role='img' aria-label={alt}></span>;
}
