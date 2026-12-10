import Image from 'next/image';
import { photos, type PhotoKey } from '@/lib/photos';
import { withBase } from '@/lib/base-path';

/** Responsive photograph with a fixed aspect ratio, brand tint and optional caption. */
export function Photo({
  name,
  ratio = '16 / 9',
  sizes = '(max-width: 900px) 100vw, 1440px',
  priority = false,
  caption,
  className = '',
}: {
  name: PhotoKey;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  caption?: string;
  className?: string;
}) {
  const p = photos[name];
  return (
    <figure className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={withBase(p.src)}
        alt={p.alt}
        width={p.width}
        height={p.height}
        sizes={sizes}
        priority={priority}
        style={{ objectPosition: p.position }}
      />
      <span className="photo-tint" aria-hidden="true" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
