import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/store/product-card";
import { IntentionSection, Lookbook } from "@/components/store/editorial";
import { products } from "@/lib/catalog";
import { pageHead } from "@/lib/page-head";
import campaign from "@/assets/solea-campaign.jpg.asset.json";
import editorial from "@/assets/solea-editorial.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "The new swim edit",
      "Discover SOLÉA: premium swimwear, considered silhouettes and sun-filled escapes. Designed for endless summer.",
    ),
  component: Index,
});
function Index() {
  const categories = ["Bikini Tops", "Bikini Bottoms", "One-Pieces", "Resortwear"];
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={campaign.url}
          alt="SOLÉA swimwear campaign on a sunlit Mediterranean coastline"
          fetchPriority="high"
        />
        <div className="hero-content">
          <span className="eyebrow">SOLÉA · SUMMER 2026</span>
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
        <img
          src={editorial.url}
          alt="A quiet summer moment on a Mediterranean beach"
          className="editorial-image"
          loading="lazy"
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
          {categories.map((category, index) => (
            <Link className="category" key={category} to="/shop" search={{ category }}>
              <img
                src={products[index === 3 ? 4 : index]?.image ?? campaign.url}
                alt={`Shop SOLÉA ${category}`}
                loading="lazy"
              />
              <span className="category-label">
                {category.toUpperCase()} <ArrowRight className="size-4" strokeWidth={1} />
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
        <img src={campaign.url} alt="SOLÉA — born between the ocean and the city" loading="lazy" />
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
            THE SOLÉA STORY <ArrowRight className="size-4" strokeWidth={1} />
          </Link>
        </div>
      </section>
    </>
  );
}
