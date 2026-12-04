import type { ReactElement } from "react";

export interface Photo {
  readonly src: string;
  readonly alt: string;
}

/**
 * Portrait photographs side by side, filling their section.
 *
 * @param props - The spread settings.
 * @param props.photos - The photographs; the first is the one shown on mobile.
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
      {photos.map((photo) => (
        <img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          loading={priority ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}
