import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Heart, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ProductCard } from "@/components/store/product-card";
import { useStore } from "@/components/store/store-context";
import { products, sizes, formatPrice } from "@/lib/catalog";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/product/$id")({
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
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuide, setSizeGuide] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const { favorites, toggleFavorite, addItem } = useStore();
  const saved = favorites.includes(product.id);
  function addToBag(): void {
    if (size.length === 0) {
      setSizeError(true);
      return;
    }
    addItem(product, size, quantity);
  }
  return (
    <>
      <section className="product-detail">
        <img
          className="product-detail-image"
          src={product.image}
          alt={`${product.name} in ${product.color}`}
        />
        <div className="product-detail-info">
          <Link to="/shop" className="eyebrow text-muted-foreground">
            SHOP / {product.category.toUpperCase()}
          </Link>
          <h1>{product.name}</h1>
          <p>{formatPrice(product.price)}</p>
          <p className="product-description">{product.description}</p>
          <p className="detail-label">COLOUR — {product.color.toUpperCase()}</p>
          <div className="detail-swatches">
            <span
              className={`swatch swatch-${product.swatch} swatch-selected`}
              aria-label={product.color}
            />
          </div>
          <div className="flex justify-between items-center mb-3">
            <p className="detail-label mb-0">SELECT YOUR SIZE</p>
            <Button
              variant="fashionIcon"
              size="sm"
              className="text-[10px] underline p-0"
              onClick={() => {
                setSizeGuide(true);
              }}
            >
              Size guide
            </Button>
          </div>
          <div className="size-options">
            {sizes.map((value) => (
              <Button
                key={value}
                variant="fashionOutline"
                className={size === value ? "selected" : ""}
                aria-pressed={size === value}
                onClick={() => {
                  setSize(value);
                  setSizeError(false);
                }}
              >
                {value}
              </Button>
            ))}
          </div>
          {sizeError && (
            <p role="alert" className="text-destructive text-xs mb-5">
              Please select your size.
            </p>
          )}
          <div className="detail-quantity">
            <Button
              variant="fashionIcon"
              size="icon"
              disabled={quantity === 1}
              aria-label="Decrease quantity"
              onClick={() => {
                setQuantity((value) => Math.max(1, value - 1));
              }}
            >
              <Minus strokeWidth={1} />
            </Button>
            <span>{quantity}</span>
            <Button
              variant="fashionIcon"
              size="icon"
              aria-label="Increase quantity"
              onClick={() => {
                setQuantity((value) => value + 1);
              }}
            >
              <Plus strokeWidth={1} />
            </Button>
          </div>
          <Button variant="fashion" className="w-full" onClick={addToBag}>
            ADD TO BAG <ArrowRight className="ml-auto" strokeWidth={1} />
          </Button>
          <Button variant="fashionOutline" className="w-full mt-3" onClick={addToBag}>
            BUY NOW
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
                text: "Designed for a comfortable, close fit. Choose your usual size. Between sizes? We recommend sizing up. See our size guide for measurements.",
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
                { label: "XS", bust: "78–82", waist: "60–64", hip: "86–90" },
                { label: "S", bust: "83–87", waist: "65–69", hip: "91–95" },
                { label: "M", bust: "88–92", waist: "70–74", hip: "96–100" },
                { label: "L", bust: "93–97", waist: "75–79", hip: "101–105" },
                { label: "XL", bust: "98–102", waist: "80–84", hip: "106–110" },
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
