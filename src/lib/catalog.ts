import fruitSarong from "@/assets/photos/fruit-sarong.jpg";
import marketPlum from "@/assets/photos/market-plum.jpg";
import noirBar from "@/assets/photos/noir-bar.jpg";
import noirWall from "@/assets/photos/noir-wall.jpg";
import plumTriangle from "@/assets/photos/plum-triangle.jpg";
import skyBoard from "@/assets/photos/sky-board.jpg";
import skySurf from "@/assets/photos/sky-surf.jpg";
import terracottaDetail from "@/assets/photos/terracotta-detail.jpg";
import terracottaShells from "@/assets/photos/terracotta-shells.jpg";
import yellowScooter from "@/assets/photos/yellow-scooter.jpg";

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
}
export const products: readonly Product[] = [
  {
    id: "marea-triangle-top",
    name: "Marea Triangle Bikini Top",
    price: 89,
    color: "Plum",
    swatch: "plum",
    category: "Bikini Tops",
    style: "Triangle",
    image: plumTriangle,
    hoverImage: marketPlum,
    description:
      "Sun-washed minimalism meets an effortless fit. Our signature triangle top, made for slow days and saltwater swims.",
  },
  {
    id: "sol-high-rise-bottom",
    name: "Sol High-Rise Bikini Bottom",
    price: 79,
    color: "Sky",
    swatch: "sky",
    category: "Bikini Bottoms",
    style: "High-rise",
    image: skyBoard,
    hoverImage: skySurf,
    description:
      "A softly sculpted silhouette with a flattering high waist. Considered coverage, effortless confidence.",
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
  },
  {
    id: "isla-bandeau-top",
    name: "Isla Bandeau Top",
    price: 95,
    color: "Terracotta",
    swatch: "terracotta",
    category: "Bikini Tops",
    style: "Bandeau",
    image: terracottaShells,
    hoverImage: terracottaDetail,
    description:
      "A sun-kissed shade and softly gathered bandeau. An understated statement, designed to feel like summer.",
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
  },
];
export const sizes: readonly string[] = ["XS", "S", "M", "L", "XL"];
export const shippingThreshold = 250;
export function formatPrice(value: number): string {
  return `$${value.toFixed(0)}`;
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
  readonly size: string;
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
