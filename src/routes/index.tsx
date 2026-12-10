import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/store/product-card";
import { IslandsSection } from "@/components/store/editorial";
import { products } from "@/lib/catalog";
import { pageHead } from "@/lib/page-head";
import { PhotoSpread } from "@/components/store/photo-spread";
import goldenPalms from "@/assets/photos/golden-palms.jpg";
import skyBoard from "@/assets/photos/sky-board.jpg";
import heroVideo from "@/assets/IMG_1571.mp4";
import sunsetBoard from "@/assets/photos/sunset-board.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "The new swim edit",
      "Discover KALISTÉA: premium swimwear, considered silhouettes and sun-filled escapes. Designed for endless summer.",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <section className="hero">
        <PhotoSpread
          priority
          photos={[
            { src: heroVideo, alt: "KALISTÉA Cyclades summer campaign film", video: true },
            { src: goldenPalms, alt: "Golden hour beneath the palms in a cacao bikini" },
            { src: skyBoard, alt: "A sky blue bikini and a yellow surfboard at dusk" },
          ]}
        />
        <div className="hero-content">
          <h1>CYCLADES</h1>
          <p className="hero-description">WHERE GREEK ISLANDS KISS THE SKIN</p>
          <Button variant="campaign" asChild>
            <Link to="/shop">
              SHOP NOW <ArrowRight strokeWidth={1} className="ml-6" />
            </Link>
          </Button>
        </div>
        <div className="hero-bottom">
          <span className="hero-location">
            <MapPin className="size-3" strokeWidth={1} /> SOMEWHERE BY THE SEA
          </span>
          <ArrowDown className="size-4" strokeWidth={1} />
        </div>
      </section>
      <section className="section-shell">
        <div className="section-heading">
          <h2 className="section-title-minimal">NEW ARRIVALS</h2>
        </div>
        <div className="product-grid product-grid-flush">
          {products.slice(0, 6).map((product) => (
            <ProductCard product={product} key={product.id} tag="NEW" />
          ))}
        </div>
      </section>
      <section className="media-divider">
        <img
          src={sunsetBoard}
          alt="Carrying a surfboard along the shore at sunset"
          loading="lazy"
        />
      </section>
      <IslandsSection />
    </>
  );
}
