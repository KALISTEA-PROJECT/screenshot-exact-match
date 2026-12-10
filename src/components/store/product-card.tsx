import { useState } from "react";
import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/components/store/store-context";
import { ColorSwatches } from "@/components/store/color-swatches";
import { findVariant, formatPrice, sizes, soldAsSet } from "@/lib/catalog";
import type { Product } from "@/lib/catalog";

export function ProductCard({
  product,
  tag = "",
}: {
  readonly product: Product;
  readonly tag?: string;
}): ReactElement {
  const { favorites, toggleFavorite, addItem } = useStore();
  const [choosingSize, setChoosingSize] = useState(false);
  const [colorName, setColorName] = useState(product.variants[0].name);
  const variant = findVariant(product, colorName);
  const saved = favorites.includes(product.id);
  const [mainImage, hoverImage = mainImage] = variant.images;
  return (
    <article>
      <div className="product-photo">
        <Link to="/product/$id" params={{ id: product.id }} search={{ color: variant.name }}>
          <img src={mainImage} alt={`${product.name} in ${variant.name}`} loading="lazy" />
          <img className="product-hover" src={hoverImage} alt="" loading="lazy" />
        </Link>
        {tag.length > 0 && <span className="product-tag">{tag}</span>}
        <Button
          variant="fashionIcon"
          size="icon"
          className="product-favorite"
          aria-label={`${saved ? "Remove" : "Save"} ${product.name} ${saved ? "from" : "to"} wishlist`}
          aria-pressed={saved}
          onClick={() => {
            toggleFavorite(product.id);
          }}
        >
          <Heart fill={saved ? "currentColor" : "none"} strokeWidth={1.2} />
        </Button>
        <div className="quick-add">
          {soldAsSet(product) ? (
            <Button variant="quickAdd" className="w-full" asChild>
              <Link to="/product/$id" params={{ id: product.id }} search={{ color: variant.name }}>
                CHOOSE YOUR SIZES <Plus strokeWidth={1} />
              </Link>
            </Button>
          ) : choosingSize ? (
            <div className="quick-sizes">
              {sizes.map((size) => (
                <Button
                  variant="fashionIcon"
                  size="sm"
                  key={size}
                  aria-label={`Add ${product.name} in ${variant.name}, size ${size}`}
                  onClick={() => {
                    addItem(product, `${variant.name} / Size ${size}`, 1, variant.name);
                    setChoosingSize(false);
                  }}
                >
                  {size}
                </Button>
              ))}
            </div>
          ) : (
            <Button
              variant="quickAdd"
              className="w-full"
              onClick={() => {
                setChoosingSize(true);
              }}
            >
              QUICK ADD <Plus strokeWidth={1} />
            </Button>
          )}
        </div>
      </div>
      <div className="product-meta">
        <div className="product-meta-top">
          <Link to="/product/$id" params={{ id: product.id }} search={{ color: variant.name }}>
            {product.name}
          </Link>
          <span>{formatPrice(product.price)}</span>
        </div>
        <p className="product-color">
          {variant.name} · S–L
          {product.variants.length > 1 ? ` · ${product.variants.length} colours` : ""}
        </p>
        <ColorSwatches
          size="small"
          variants={product.variants}
          selected={variant.name}
          onSelect={setColorName}
        />
      </div>
    </article>
  );
}
