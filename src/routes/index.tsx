import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/store/product-card";
import { BrandName } from "@/components/store/brand-name";
import { IntentionSection, Lookbook } from "@/components/store/editorial";
import { products } from "@/lib/catalog";
import { pageHead } from "@/lib/page-head";
import { PhotoSpread } from "@/components/store/photo-spread";
import beachHouse from "@/assets/photos/beach-house.jpg";
import cacaoCoconut from "@/assets/photos/cacao-coconut.jpg";
import cacaoTable from "@/assets/photos/cacao-table.jpg";
import goldenPalms from "@/assets/photos/golden-palms.jpg";
import palmShore from "@/assets/photos/palm-shore.jpg";
import skyBoard from "@/assets/photos/sky-board.jpg";
import skySurf from "@/assets/photos/sky-surf.jpg";
import sunsetBoard from "@/assets/photos/sunset-board.jpg";
import terracottaDetail from "@/assets/photos/terracotta-detail.jpg";
import yellowScooter from "@/assets/photos/yellow-scooter.jpg";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "The new swim edit",
      "Discover KALISTÉA: premium swimwear, considered silhouettes and sun-filled escapes. Designed for endless summer.",
    ),
  component: Index,
});
function Index() {
  const categories = [
    { name: "Bikini Tops", image: terracottaDetail },
    { name: "Bikini Bottoms", image: skySurf },
    { name: "One-Pieces", image: cacaoTable },
    { name: "Resortwear", image: yellowScooter },
  ];
  return (
    <>
      <section className="hero">
        <PhotoSpread
          priority
          photos={[
            { src: sunsetBoard, alt: "Carrying a surfboard along the shore at sunset" },
            { src: goldenPalms, alt: "Golden hour beneath the palms in a cacao bikini" },
            { src: skyBoard, alt: "A sky blue bikini and a yellow surfboard at dusk" },
          ]}
        />
        <div className="hero-content">
          <span className="eyebrow">
            <BrandName /> · SUMMER 2026
          </span>
          <h1>
            The new
            <br />
            <i>swim edit.</i>
          </h1>
          <p className="hero-description">
            Designed for sun, movement
            <br className="md:hidden" /> and everywhere in between.
          </p>
          <Button variant="campaign" asChild>
            <Link to="/shop" search={{ edit: "new" }}>
              SHOP NEW ARRIVALS <ArrowRight strokeWidth={1} className="ml-6" />
            </Link>
          </Button>
        </div>
        <div className="hero-bottom">
          <span className="hero-location">
            <MapPin className="size-3" strokeWidth={1} /> SOMEWHERE BY THE SEA
          </span>
          <div className="hero-pagination" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <ArrowDown className="size-4" strokeWidth={1} />
        </div>
      </section>
      <section className="section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A NEW SEASON OF SUN</span>
            <h2 className="section-title mt-3">New arrivals</h2>
            <p className="section-subtitle">Designed for endless summer.</p>
          </div>
          <Link to="/shop" search={{ edit: "new" }} className="text-link">
            SHOP THE EDIT <ArrowRight className="size-4" strokeWidth={1} />
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard product={product} key={product.id} tag="NEW" />
          ))}
        </div>
      </section>
      <section className="editorial-band">
        <PhotoSpread
          photos={[
            { src: palmShore, alt: "A fresh coconut on a palm-lined beach" },
            { src: cacaoCoconut, alt: "Resting on the sand in a cacao underwire bikini" },
          ]}
        />
        <div className="editorial-copy">
          <span className="eyebrow">THE COASTAL COLLECTION</span>
          <h2>
            Made for <i>the sun.</i>
          </h2>
          <p>
            From quiet mornings by the water to golden-hour escapes. Pieces that move with you,
            wherever summer takes you.
          </p>
          <Button variant="campaign" asChild>
            <Link to="/shop">
              DISCOVER THE COLLECTION <ArrowRight strokeWidth={1} />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR SUMMER SILHOUETTE</span>
            <h2 className="section-title mt-3">A little of what you love.</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              className="category"
              key={category.name}
              to="/shop"
              search={{ category: category.name }}
            >
              <img src={category.image} alt={`Shop KALISTÉA ${category.name}`} loading="lazy" />
              <span className="category-label">
                {category.name.toUpperCase()} <ArrowRight className="size-4" strokeWidth={1} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <div className="style-strip">
        <span>Your swim, your way.</span>
        {[
          "Triangle",
          "Bandeau",
          "Underwire",
          "High-rise",
          "Cheeky",
          "Full coverage",
          "One-piece",
        ].map((style) => (
          <Link to="/shop" search={{ style }} key={style}>
            {style.toUpperCase()} ↗
          </Link>
        ))}
      </div>
      <IntentionSection />
      <Lookbook />
      <section className="section-shell pt-0">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE ONES YOU COME BACK TO</span>
            <h2 className="section-title mt-3">Summer favourites</h2>
          </div>
          <Link to="/shop" className="text-link">
            SHOP BEST SELLERS <ArrowRight className="size-4" strokeWidth={1} />
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </section>
      <section className="story-band">
        <img src={beachHouse} alt="KALISTÉA — born between the ocean and the city" loading="lazy" />
        <div className="story-copy">
          <span className="eyebrow">OUR WORLD, YOUR SUMMER</span>
          <h2>
            Made for
            <br />
            <i>your summer.</i>
          </h2>
          <p>
            Born between the ocean and the city, our collections are designed for movement,
            confidence and effortless summer days. A feeling, more than a destination.
          </p>
          <Link to="/story" className="text-link">
            THE <BrandName /> STORY <ArrowRight className="size-4" strokeWidth={1} />
          </Link>
        </div>
      </section>
    </>
  );
}
