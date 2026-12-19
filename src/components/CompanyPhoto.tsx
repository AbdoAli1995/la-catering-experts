import React, { useEffect, useRef, useState } from 'react';
import { Utensils } from 'lucide-react';
import type { CompanyPhoto } from '../data/companyPhotos';

interface CompanyPhotoFigureProps {
  photo?: CompanyPhoto;
  companyName: string;
  /** Above-the-fold cards load straight away; everything below them waits. */
  eager?: boolean;
}

/**
 * The photo on a directory card, with the credit that goes with it.
 *
 * The box is a fixed 4:3 with the intrinsic width and height on the <img>, so
 * the card reserves the space before the file arrives and the grid never jumps.
 *
 * The photo is visible by default, including in the prerendered HTML and for a
 * visitor whose browser never runs the app: a photo that is invisible unless
 * JavaScript runs is a photo a crawler may never see. The fade is a client-side
 * nicety only - after hydration an image the browser still has to fetch is
 * hidden again and fades in on load, so a real visitor gets the same fade and
 * an image that was already decoded is never blanked.
 *
 * A company whose own site had no usable photo gets a neutral placeholder at
 * the same size, so the grid stays even and nothing is padded out with a
 * borrowed or repeated picture.
 *
 * When the photo's provenance records which dish it shows, the dish is printed
 * on the image itself, so a visitor looking at a plate can tell what it is
 * without opening anything. The name is the caterer's own wording, taken from
 * `photo.dish`; a photo whose page named no dish carries no label, because a
 * guessed dish name is worse than none.
 */
export const CompanyPhotoFigure: React.FC<CompanyPhotoFigureProps> = ({
  photo,
  companyName,
  eager = false,
}) => {
  // Starts visible: the server-rendered markup must show the photo.
  const [loaded, setLoaded] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);
  const dishLabel = photo?.dish?.trim();

  useEffect(() => {
    // Only after hydration, and only for an image the browser has not decoded
    // yet. An already-loaded photo stays visible; nothing flashes.
    if (imgRef.current && !imgRef.current.complete) setLoaded(false);
  }, []);

  if (!photo) {
    return (
      <div
        className="aspect-[4/3] w-full bg-gray-50 border-b border-gray-100 flex flex-col items-center justify-center gap-1.5"
        role="img"
        aria-label={`No photo of ${companyName} dishes available yet`}
      >
        <Utensils className="w-6 h-6 text-gray-300" aria-hidden="true" />
        <span className="text-[11px] font-medium text-gray-400">Photo not available</span>
      </div>
    );
  }

  return (
    <figure className="m-0">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
        <img
          ref={imgRef}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        {dishLabel && (
          <div className="pointer-events-none absolute bottom-2 left-2 right-2">
            <span className="inline-block max-w-full rounded-md bg-gray-950/75 px-2 py-1 text-[11px] font-semibold leading-snug text-white ring-1 ring-white/25 sm:text-xs">
              {dishLabel}
            </span>
          </div>
        )}
      </div>
      <figcaption className="px-5 pt-2 text-[11px] text-gray-500">
        <a
          href={photo.creditUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="hover:text-amber-800 hover:underline"
        >
          Photo: {companyName}
        </a>
      </figcaption>
    </figure>
  );
};
