import { useState } from "react";
import type { ReactElement } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Heart, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ProductCard } from "@/components/store/product-card";
import { ProductGallery } from "@/components/store/product-gallery";
import { ColorSwatches } from "@/components/store/color-swatches";
import { z } from "zod";
import { useStore } from "@/components/store/store-context";
import { products, sizes, findVariant, formatFullPrice, setSize, soldAsSet } from "@/lib/catalog";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/product/$id")({
  validateSearch: z.object({
    color: z.string().optional(),
  }),
  loader: ({ params }) => {
    const product = products.find((item) => item.id === params.id);
    if (product === undefined) {
      throw notFound();
    }
    return product;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.name ?? "Piece unavailable",
      loaderData?.description ?? "Explore the KALISTÉA swimwear collection.",
    ),
  component: ProductDetail,
});
function ProductDetail() {
  const product = Route.useLoaderData();
  const isSet = soldAsSet(product);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const variant = findVariant(product, search.color);
  const [size, setSizeValue] = useState("");
  const [topSize, setTopSize] = useState("");
  const [bottomSize, setBottomSize] = useState("");
  const [sizeGuide, setSizeGuide] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const { favorites, toggleFavorite, addItem } = useStore();
  const saved = favorites.includes(product.id);
  function addToBag(): void {
    if (isSet) {
      if (topSize.length === 0 || bottomSize.length === 0) {
        setSizeError(true);
        return;
      }
      addItem(product, `${variant.name} / ${setSize(topSize, bottomSize)}`, 1, variant.name);
      return;
    }
    if (size.length === 0) {
      setSizeError(true);
      return;
    }
    addItem(product, `${variant.name} / Size ${size}`, 1, variant.name);
  }
  function sizeRow(
    label: string,
    value: string,
    choose: (next: string) => void,
    withChart: boolean,
  ): ReactElement {
    return (
      <div className="detail-row">
        <span className="detail-row-label">{label}</span>
        <div className="size-boxes" role="group" aria-label={label}>
          {sizes.map((option) => (
            <button
              type="button"
              key={option}
              className={value === option ? "selected" : ""}
              aria-pressed={value === option}
              onClick={() => {
                choose(option);
                setSizeError(false);
              }}
            >
              {option}
            </button>
          ))}
          {withChart && (
            <button
              type="button"
              className="size-chart-link"
              onClick={() => {
                setSizeGuide(true);
              }}
            >
              SIZE GUIDE
            </button>
          )}
        </div>
      </div>
    );
  }
  return (
    <>
      <section className="product-detail">
        <ProductGallery
          key={variant.name}
          photos={variant.images.map((image, index) => ({
            src: image,
            alt: `${product.name} in ${variant.name}, photo ${index + 1}`,
          }))}
        />
        <div className="product-detail-info">
          <Link to="/shop" className="detail-breadcrumb">
            SHOP / {product.category.toUpperCase()}
          </Link>
          <h1>{product.name}</h1>
          {isSet && <span className="detail-set-tag">TOP + BOTTOM SET</span>}
          <p className="detail-price">
            {formatFullPrice(product.price)}{" "}
            <span>
              Tax included.{" "}
              <Link to="/info/$slug" params={{ slug: "shipping-delivery" }}>
                Shipping
              </Link>{" "}
              calculated at checkout.
            </span>
          </p>
          <div className="detail-row">
            <span className="detail-row-label">
              Color <strong>{variant.name.toUpperCase()}</strong>
            </span>
            <ColorSwatches
              size="large"
              variants={product.variants}
              selected={variant.name}
              onSelect={(name) => {
                void navigate({
                  search: (previous) => ({ ...previous, color: name }),
                  replace: true,
                  resetScroll: false,
                });
              }}
            />
          </div>
          {isSet ? (
            <>
              {sizeRow("Top size", topSize, setTopSize, true)}
              {sizeRow("Bottom size", bottomSize, setBottomSize, false)}
            </>
          ) : (
            sizeRow("Size", size, setSizeValue, true)
          )}
          {sizeError && (
            <p role="alert" className="text-destructive text-xs mb-4">
              {isSet ? "Please select a top size and a bottom size." : "Please select your size."}
            </p>
          )}
          <Button variant="fashion" className="detail-add w-full" onClick={addToBag}>
            {isSet ? "ADD THE SET TO CART" : "ADD TO CART"}
          </Button>
          <Button
            variant="fashionIcon"
            className="w-full text-[10px] mt-2"
            aria-pressed={saved}
            onClick={() => {
              toggleFavorite(product.id);
            }}
          >
            <Heart strokeWidth={1} fill={saved ? "currentColor" : "none"} />
            {saved ? "SAVED TO WISHLIST" : "ADD TO WISHLIST"}
          </Button>
          <p className="detail-shipping">
            <Truck strokeWidth={1.2} /> Free express shipping from $250
          </p>
          <p className="product-description">{product.description}</p>
          <div className="product-accordion">
            {[
              {
                title: "DETAILS",
                text: "A considered silhouette with clean finishing and a soft feel. Designed to move naturally with you.",
              },
              {
                title: "MATERIALS",
                text: "This is a sample product. Final fabric composition and certified material information will be confirmed before launch.",
              },
              {
                title: "FIT & SIZE",
                text: "Designed for a comfortable, close fit. Choose your usual size. Between sizes? We recommend sizing up. See our size chart for measurements.",
              },
              {
                title: "CARE",
                text: "Rinse after swimming. Gentle hand wash in cool water, dry flat in shade. Avoid bleach, tumble drying and prolonged contact with sunscreen.",
              },
              {
                title: "SHIPPING & RETURNS",
                text: "Complimentary express shipping on orders over $250. Delivery times and the returns policy will be confirmed before our store launches.",
              },
            ].map((detail) => (
              <details key={detail.title}>
                <summary>{detail.title}</summary>
                <p>{detail.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="section-shell">
        <div className="section-heading">
          <h2 className="section-title">Complete your summer.</h2>
          <Link to="/shop" className="text-link">
            EXPLORE ALL <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="product-grid">
          {products
            .filter((item) => item.id !== product.id)
            .slice(0, 4)
            .map((item) => (
              <ProductCard product={item} key={item.id} />
            ))}
        </div>
      </section>
      <Dialog open={sizeGuide} onOpenChange={setSizeGuide}>
        <DialogContent>
          <DialogTitle className="section-title">Find your fit.</DialogTitle>
          <DialogDescription>
            Sample body measurements in centimetres. Final sizing will be confirmed before launch.
          </DialogDescription>
          <table className="w-full text-xs text-left mt-5">
            <thead>
              <tr className="border-b border-border">
                <th className="py-3">Size</th>
                <th>Bust</th>
                <th>Waist</th>
                <th>Hip</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: "S", bust: "83–87", waist: "65–69", hip: "91–95" },
                { label: "M", bust: "88–92", waist: "70–74", hip: "96–100" },
                { label: "L", bust: "93–97", waist: "75–79", hip: "101–105" },
              ].map((row) => (
                <tr key={row.label} className="border-b border-border">
                  <td className="py-3">{row.label}</td>
                  <td>{row.bust}</td>
                  <td>{row.waist}</td>
                  <td>{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DialogContent>
      </Dialog>
    </>
  );
}
