import type { ReactElement } from "react";
import type { Variant } from "@/lib/catalog";

/**
 * Round colour swatches; the selected colourway is ringed.
 *
 * @param props - The swatch settings.
 * @param props.variants - The colourways to offer.
 * @param props.selected - The name of the selected colourway.
 * @param props.onSelect - Called with a colourway name when a swatch is chosen.
 * @param props.size - "large" on the product page, "small" on product cards.
 * @returns The swatch list.
 */
export function ColorSwatches({
  variants,
  selected,
  onSelect,
  size,
}: {
  readonly variants: ReadonlyArray<Variant>;
  readonly selected: string;
  readonly onSelect: (name: string) => void;
  readonly size: "large" | "small";
}): ReactElement {
  return (
    <div className={`color-swatches color-swatches-${size}`} role="radiogroup" aria-label="Colour">
      {variants.map((variant) => (
        <button
          type="button"
          key={variant.name}
          role="radio"
          aria-checked={variant.name === selected}
          aria-label={variant.name}
          title={variant.name}
          className={variant.name === selected ? "selected" : ""}
          onClick={() => {
            onSelect(variant.name);
          }}
        >
          <span style={{ background: variant.swatch }} />
        </button>
      ))}
    </div>
  );
}
