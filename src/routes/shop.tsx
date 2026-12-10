import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/store/product-card";
import { Button } from "@/components/ui/button";
import { products, sizes } from "@/lib/catalog";
import shopBanner from "@/assets/photos/terracotta-duo.jpg";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/shop")({
  validateSearch: z.object({
    category: z.string().optional(),
    style: z.string().optional(),
    edit: z.string().optional(),
  }),
  head: () =>
    pageHead(
      "Shop swimwear & resortwear",
      "Explore KALISTÉA swimwear: timeless bikini tops, considered bottoms, elegant one-pieces and effortless resortwear.",
    ),
  component: Shop,
});
function Shop() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = search.category ?? "All";
  const style = search.style ?? "All";
  const [size, setSize] = useState("All");
  const [sort, setSort] = useState("Featured");
  const filtered = products.filter(
    (product) =>
      (category === "All" ||
        (category === "Swimwear" && product.category !== "Resortwear") ||
        product.category === category) &&
      (style === "All" || product.style === style),
  );
  const sorted = filtered.toSorted((first, second) =>
    sort === "Price: low to high"
      ? first.price - second.price
      : sort === "Price: high to low"
        ? second.price - first.price
        : 0,
  );
  const title = search.edit === "new" ? "New Arrivals" : category === "All" ? "Shop All" : category;
  function changeFilter(key: "category" | "style", value: string): void {
    void navigate({ search: (previous) => ({ ...previous, [key]: value }) });
  }
  return (
    <>
      <section className="shop-banner">
        <img src={shopBanner} alt="A slow afternoon in warm earth tones" />
        <div className="shop-banner-copy">
          <nav className="shop-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">HOME</Link> / <span>{title.toUpperCase()}</span>
          </nav>
          <h1>{title}</h1>
        </div>
      </section>
      <div className="shop-toolbar">
        <div className="shop-filters">
          <SlidersHorizontal className="size-4" strokeWidth={1} />
          <select
            aria-label="Filter category"
            value={category}
            onChange={(event) => {
              changeFilter("category", event.target.value);
            }}
          >
            {["All", "Swimwear", "Bikinis", "One-Pieces", "Resortwear"].map((value) => (
              <option key={value} value={value}>
                {value === "All" ? "FILTERS" : value}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter size"
            value={size}
            onChange={(event) => {
              setSize(event.target.value);
            }}
          >
            {["All", ...sizes].map((value) => (
              <option key={value} value={value}>
                {value === "All" ? "SIZE" : value}
              </option>
            ))}
          </select>
        </div>
        <span className="shop-count">
          {sorted.length} PRODUCTS{size === "All" ? "" : ` · SIZE ${size}`}
        </span>
        <select
          className="shop-sort"
          aria-label="Sort products"
          value={sort}
          onChange={(event) => {
            setSort(event.target.value);
          }}
        >
          {["Featured", "Price: low to high", "Price: high to low"].map((value) => (
            <option key={value} value={value}>
              {value.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
      <div className="shop-results">
        {sorted.length > 0 ? (
          <div className="product-grid product-grid-flush">
            {sorted.map((product) => (
              <ProductCard product={product} key={product.id} tag="NEW" />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2 className="section-title">Your next favourite is coming.</h2>
            <p>No pieces match this selection just yet.</p>
            <Button
              variant="fashionOutline"
              onClick={() => {
                setSize("All");
                void navigate({ search: {} });
              }}
            >
              CLEAR FILTERS
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
