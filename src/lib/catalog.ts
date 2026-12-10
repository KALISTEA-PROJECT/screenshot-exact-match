import cacaoCoconut from "@/assets/photos/cacao-coconut.jpg";
import cacaoTable from "@/assets/photos/cacao-table.jpg";
import fruitSarong from "@/assets/photos/fruit-sarong.jpg";
import goldenPalms from "@/assets/photos/golden-palms.jpg";
import marketDuo from "@/assets/photos/market-duo.jpg";
import marketFruit from "@/assets/photos/market-fruit.jpg";
import mirrorDuo from "@/assets/photos/mirror-duo.jpg";
import palmShore from "@/assets/photos/palm-shore.jpg";
import terracottaDuo from "@/assets/photos/terracotta-duo.jpg";
import marketPlum from "@/assets/photos/market-plum.jpg";
import noirBar from "@/assets/photos/noir-bar.jpg";
import noirWall from "@/assets/photos/noir-wall.jpg";
import plumTriangle from "@/assets/photos/plum-triangle.jpg";
import skyBoard from "@/assets/photos/sky-board.jpg";
import stripeKnitNight from "@/assets/photos/stripe-knit-night.jpg";
import skySurf from "@/assets/photos/sky-surf.jpg";
import terracottaDetail from "@/assets/photos/terracotta-detail.jpg";
import terracottaShells from "@/assets/photos/terracotta-shells.jpg";
import yellowScooter from "@/assets/photos/yellow-scooter.jpg";

/** One colourway of a product, with the photos that show it. */
export interface Variant {
  readonly name: string;
  /** CSS colour (or gradient) used for the round swatch. */
  readonly swatch: string;
  readonly images: ReadonlyArray<string>;
}
export interface Product {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly color: string;
  readonly swatch: string;
  readonly category: string;
  readonly style: string;
  readonly image: string;
  readonly hoverImage: string;
  readonly description: string;
  readonly variants: readonly [Variant, ...Array<Variant>];
}
export const products: readonly Product[] = [
  {
    id: "marea-triangle-top",
    name: "Marea Triangle Bikini",
    price: 89,
    color: "Plum",
    swatch: "plum",
    category: "Bikinis",
    style: "Triangle",
    image: plumTriangle,
    hoverImage: marketPlum,
    description:
      "Sun-washed minimalism meets an effortless fit. Our signature triangle top, made for slow days and saltwater swims.",
    variants: [
      { name: "Plum", swatch: "#5b2a45", images: [plumTriangle, marketPlum, marketFruit] },
      { name: "Coral", swatch: "#e9836c", images: [marketDuo, marketPlum] },
      { name: "Noir", swatch: "#1f1c1a", images: [noirWall, noirBar] },
    ],
  },
  {
    id: "sol-high-rise-bottom",
    name: "Sol High-Rise Bikini",
    price: 79,
    color: "Sky",
    swatch: "sky",
    category: "Bikinis",
    style: "High-rise",
    image: skyBoard,
    hoverImage: skySurf,
    description:
      "A softly sculpted silhouette with a flattering high waist. Considered coverage, effortless confidence.",
    variants: [
      { name: "Sky", swatch: "#a9c8e2", images: [skyBoard, skySurf, mirrorDuo] },
      {
        name: "Cacao",
        swatch: "#7a3e26",
        images: [goldenPalms, cacaoCoconut, cacaoTable, palmShore],
      },
    ],
  },
  {
    id: "luna-one-piece",
    name: "Luna One-Piece",
    price: 149,
    color: "Noir",
    swatch: "black",
    category: "One-Pieces",
    style: "One-piece",
    image: noirBar,
    hoverImage: noirWall,
    description:
      "A timeless scoop neck and clean lines. The one-piece that takes you from morning swims to evenings by the sea.",
    variants: [{ name: "Noir", swatch: "#1f1c1a", images: [noirBar, noirWall] }],
  },
  {
    id: "isla-bandeau-top",
    name: "Isla Bandeau Bikini",
    price: 95,
    color: "Terracotta",
    swatch: "terracotta",
    category: "Bikinis",
    style: "Bandeau",
    image: terracottaShells,
    hoverImage: terracottaDetail,
    description:
      "A sun-kissed shade and softly gathered bandeau. An understated statement, designed to feel like summer.",
    variants: [
      {
        name: "Terracotta",
        swatch: "#d9622b",
        images: [terracottaShells, terracottaDetail, terracottaDuo],
      },
    ],
  },
  {
    id: "terra-linen-sarong",
    name: "Terra Linen Sarong",
    price: 115,
    color: "Noir",
    swatch: "black",
    category: "Resortwear",
    style: "Full coverage",
    image: fruitSarong,
    hoverImage: yellowScooter,
    description:
      "Light, easy and endlessly versatile. A flowing linen layer for the moments between the beach and everywhere else.",
    variants: [{ name: "Noir", swatch: "#1f1c1a", images: [fruitSarong, yellowScooter] }],
  },
  {
    id: "naxos-stripe-knit-dress",
    name: "Naxos Stripe Knit Dress",
    price: 135,
    color: "Sunset Stripe",
    swatch: "terracotta",
    category: "Resortwear",
    style: "Full coverage",
    image: stripeKnitNight,
    hoverImage: stripeKnitNight,
    description:
      "A soft open knit in sunset stripes, cut to wrap the body. Made for warm nights on the sand after the sun goes down.",
    variants: [
      {
        name: "Sunset Stripe",
        swatch:
          "linear-gradient(135deg, #8c6bb1 0 25%, #f08a4b 25% 50%, #e9c46a 50% 75%, #6b4f3a 75%)",
        images: [stripeKnitNight],
      },
    ],
  },
];
export const sizes: readonly string[] = ["S", "M", "L"];
export const shippingThreshold = 250;
export function formatPrice(value: number): string {
  return `$${value.toFixed(0)}`;
}
/**
 * Finds a product's colourway by name, falling back to its first colourway.
 *
 * @param product - The product.
 * @param name - The colourway name, if one was chosen.
 * @returns The matching colourway.
 */
export function findVariant(product: Product, name: string | undefined): Variant {
  return product.variants.find((variant) => variant.name === name) ?? product.variants[0];
}
export function formatFullPrice(value: number): string {
  return `$${value.toFixed(2)} USD`;
}
/**
 * Bikinis are sold as a set: the shopper picks a top size and a bottom size.
 *
 * @param product - The product to check.
 * @returns Whether the product is sold as a top-and-bottom set.
 */
export function soldAsSet(product: Product): boolean {
  return product.category === "Bikinis";
}
export function setSize(top: string, bottom: string): string {
  return `Top ${top} · Bottom ${bottom}`;
}
export function shippingMessage(subtotal: number): string {
  if (subtotal > shippingThreshold) {
    return "Your order qualifies for complimentary express shipping.";
  }
  if (subtotal === shippingThreshold) {
    return "Add one more item for complimentary express shipping.";
  }
  return `You're ${formatPrice(shippingThreshold - subtotal)} away from complimentary shipping.`;
}
export interface BagItem {
  readonly productId: string;
  /** Full selection label, including the colourway, e.g. "Coral / Top S · Bottom M". */
  readonly size: string;
  readonly color?: string;
  readonly quantity: number;
}
export function bagSubtotal(items: readonly BagItem[]): number {
  return items.reduce(
    (total, item) =>
      total +
      (products.find((product) => product.id === item.productId)?.price ?? 0) * item.quantity,
    0,
  );
}
