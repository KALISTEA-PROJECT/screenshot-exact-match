import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/store/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/catalog";
import { pageHead } from "@/lib/page-head";
import { BrandName } from "@/components/store/brand-name";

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
  const [color, setColor] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [price, setPrice] = useState("All");
  const filtered = products.filter(
    (product) =>
      (category === "All" ||
        (category === "Swimwear" && product.category !== "Resortwear") ||
        product.category === category) &&
      (style === "All" || product.style === style) &&
      (color === "All" || product.color === color) &&
      (price === "All" || product.price < 100),
  );
  const sorted = filtered.toSorted((first, second) =>
    sort === "Price: low to high"
      ? first.price - second.price
      : sort === "Price: high to low"
        ? second.price - first.price
        : 0,
  );
  function changeFilter(key: "category" | "style", value: string): void {
    void navigate({ search: (previous) => ({ ...previous, [key]: value }) });
  }
  return (
    <>
      <section className="collection-heading">
        <span className="eyebrow">
          THE <BrandName /> COLLECTION
        </span>
        <h1>
          {search.edit === "new" ? "New arrivals" : category === "All" ? "The swim edit" : category}
        </h1>
        <p>Considered silhouettes. Sun-kissed shades. Your endless summer starts here.</p>
      </section>
      <div className="shop-toolbar">
        <SlidersHorizontal className="size-4" strokeWidth={1} />
        <select
          aria-label="Filter category"
          value={category}
          onChange={(event) => {
            changeFilter("category", event.target.value);
          }}
        >
          {["All", "Swimwear", "Bikini Tops", "Bikini Bottoms", "One-Pieces", "Resortwear"].map(
            (value) => (
              <option key={value} value={value}>
                {value === "All" ? "Category" : value}
              </option>
            ),
          )}
        </select>
        <select
          aria-label="Filter size"
          value={size}
          onChange={(event) => {
            setSize(event.target.value);
          }}
        >
          {["All", "XS", "S", "M", "L", "XL"].map((value) => (
            <option key={value} value={value}>
              {value === "All" ? "Size" : value}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter color"
          value={color}
          onChange={(event) => {
            setColor(event.target.value);
          }}
        >
          {["All", "Noir", "Plum", "Sky", "Terracotta"].map((value) => (
            <option key={value} value={value}>
              {value === "All" ? "Colour" : value}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter style"
          value={style}
          onChange={(event) => {
            changeFilter("style", event.target.value);
          }}
        >
          {[
            "All",
            "Triangle",
            "Bandeau",
            "Underwire",
            "High-rise",
            "Cheeky",
            "Full coverage",
            "One-piece",
          ].map((value) => (
            <option key={value} value={value}>
              {value === "All" ? "Style" : value}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter price"
          value={price}
          onChange={(event) => {
            setPrice(event.target.value);
          }}
        >
          <option value="All">Price</option>
          <option value="under100">Under $100</option>
        </select>
        <span className="shop-count">
          {sorted.length} pieces{size !== "All" ? ` · Size ${size}` : ""}
        </span>
        <select
          aria-label="Sort products"
          value={sort}
          onChange={(event) => {
            setSort(event.target.value);
          }}
        >
          {["Featured", "Newest", "Price: low to high", "Price: high to low", "Best selling"].map(
            (value) => (
              <option key={value}>{value}</option>
            ),
          )}
        </select>
      </div>
      <div className="shop-results">
        {sorted.length > 0 ? (
          <div className="product-grid">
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
                setColor("All");
                setPrice("All");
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
