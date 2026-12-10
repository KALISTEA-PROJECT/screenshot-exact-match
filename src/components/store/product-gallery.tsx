import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";
import type { Photo } from "@/components/store/photo-spread";

/**
 * Product photos stacked for scrolling, with a thumbnail rail that follows the photo in view.
 *
 * @param props - The gallery settings.
 * @param props.photos - The product photographs, in display order.
 * @returns The product gallery.
 */
export function ProductGallery({
  photos,
}: {
  readonly photos: ReadonlyArray<Photo>;
}): ReactElement {
  const [active, setActive] = useState(0);
  const frames = useRef<Array<Element | null>>([]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = frames.current.indexOf(entry.target);
            if (index >= 0) {
              setActive(index);
            }
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const frame of frames.current) {
      if (frame !== null) {
        observer.observe(frame);
      }
    }
    return () => {
      observer.disconnect();
    };
  }, [photos]);
  return (
    <div className="pdp-gallery">
      <div className="pdp-thumbs" aria-label="Product photos">
        {photos.map((photo, index) => (
          <button
            type="button"
            key={photo.src}
            className={index === active ? "active" : ""}
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === active}
            onClick={() => {
              frames.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <img src={photo.src} alt="" />
          </button>
        ))}
      </div>
      <div className="pdp-main">
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            className="pdp-frame"
            ref={(element) => {
              frames.current[index] = element;
            }}
          >
            <img src={photo.src} alt={photo.alt} loading={index === 0 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
    </div>
  );
}
