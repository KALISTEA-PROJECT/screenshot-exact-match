import type { ReactElement } from "react";

export interface Photo {
  readonly src: string;
  readonly alt: string;
  /** Plays the source as a muted, looping video instead of a still photograph. */
  readonly video?: boolean;
}

/**
 * Portrait photographs side by side, filling their section.
 *
 * @param props - The spread settings.
 * @param props.photos - The photographs or videos; the first sits in the middle and is the one shown on mobile.
 * @param props.priority - Whether to load the photographs eagerly.
 * @returns The photo spread.
 */
export function PhotoSpread({
  photos,
  priority = false,
}: {
  readonly photos: ReadonlyArray<Photo>;
  readonly priority?: boolean;
}): ReactElement {
  return (
    <div className="photo-spread">
      {photos.map((photo) =>
        photo.video === true ? (
          <video
            key={photo.src}
            src={photo.src}
            aria-label={photo.alt}
            autoPlay
            muted
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
          />
        ) : (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            loading={priority ? "eager" : "lazy"}
          />
        ),
      )}
    </div>
  );
}
