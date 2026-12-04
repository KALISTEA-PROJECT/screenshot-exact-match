import { useState } from "react";
import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/components/store/store-context";
import { formatPrice, sizes } from "@/lib/catalog";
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
  const saved = favorites.includes(product.id);
  return (
    <article>
      <div className="product-photo">
        <Link to="/product/$id" params={{ id: product.id }}>
          <img src={product.image} alt={`${product.name} in ${product.color}`} loading="lazy" />
          <img className="product-hover" src={product.hoverImage} alt="" loading="lazy" />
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
          {choosingSize ? (
            <div className="quick-sizes">
              {sizes.map((size) => (
                <Button
                  variant="fashionIcon"
                  size="sm"
                  key={size}
                  aria-label={`Add ${product.name} size ${size}`}
                  onClick={() => {
                    addItem(product, size);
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
          <Link to="/product/$id" params={{ id: product.id }}>
            {product.name}
          </Link>
          <span>{formatPrice(product.price)}</span>
        </div>
        <p className="product-color">{product.color} · XS–XL</p>
        <div className="swatches" aria-label={`Color: ${product.color}`}>
          <span className={`swatch swatch-${product.swatch} swatch-selected`} />
          <span className="swatch swatch-ivory" />
          <span className="swatch swatch-black" />
        </div>
      </div>
    </article>
  );
}
