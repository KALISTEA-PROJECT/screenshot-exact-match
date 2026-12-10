import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, Heart, Menu, Minus, Plus, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useStore } from "@/components/store/store-context";
import { BrandName } from "@/components/store/brand-name";
import { products, formatPrice, bagSubtotal, shippingMessage } from "@/lib/catalog";

export function StoreHeader(): ReactElement {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState("");
  const [query, setQuery] = useState("");
  const { items, favorites, setBagOpen } = useStore();
  const home = location.pathname === "/";
  useEffect(() => {
    function updateScroll(): void {
      setScrolled(window.scrollY > 80);
    }
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);
  const count = items.reduce((total, item) => total + item.quantity, 0);
  const searchResults = products.filter((product) =>
    `${product.name} ${product.color} ${product.category}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <>
      <header
        className={`site-header ${home ? "over-campaign" : ""} ${home && scrolled ? "scrolled" : ""}`}
      >
        <div className="announcement">COMPLIMENTARY EXPRESS SHIPPING ON ORDERS OVER $250</div>
        <div className="header-inner">
          <nav className="nav-links" aria-label="Main navigation">
            <Link to="/shop">SHOP</Link>
            <Link to="/shop" search={{ edit: "new" }}>
              NEW ARRIVALS
            </Link>
            <Link to="/campaigns">COLLECTIONS</Link>
            <Link to="/story">ABOUT</Link>
            <Link to="/sustainability" className="nav-extra">
              OUR APPROACH
            </Link>
          </nav>
          <div className="mobile-menu">
            <Button
              variant="fashionIcon"
              size="icon"
              aria-label="Open menu"
              onClick={() => {
                setPanel("menu");
              }}
            >
              <Menu strokeWidth={1.3} />
            </Button>
          </div>
          <Link className="wordmark" to="/" aria-label="KALISTÉA home">
            KALISTÉA
          </Link>
          <div className="header-tools">
            <Button
              variant="fashionIcon"
              size="icon"
              aria-label="Search"
              title="Search"
              onClick={() => {
                setPanel("search");
              }}
            >
              <Search strokeWidth={1.3} />
            </Button>
            <Button
              variant="fashionIcon"
              size="icon"
              className="desktop-tool"
              aria-label="Account"
              title="Account"
              onClick={() => {
                setPanel("account");
              }}
            >
              <User strokeWidth={1.3} />
            </Button>
            <Button
              variant="fashionIcon"
              size="icon"
              className="desktop-tool"
              aria-label="Wishlist"
              title="Wishlist"
              onClick={() => {
                setPanel("wishlist");
              }}
            >
              <Heart strokeWidth={1.3} />
            </Button>
            <Button
              variant="fashionIcon"
              size="icon"
              aria-label={`Shopping bag (${count})`}
              title="Shopping bag"
              onClick={() => {
                setBagOpen(true);
              }}
            >
              <ShoppingBag strokeWidth={1.3} />
              <span className="text-[10px]">{count}</span>
            </Button>
          </div>
        </div>
      </header>
      <Sheet
        open={panel.length > 0}
        onOpenChange={(open) => {
          if (!open) {
            setPanel("");
          }
        }}
      >
        <SheetContent className="w-full sm:max-w-md p-7">
          <SheetTitle className="panel-title">
            {panel === "search" ? (
              "Find your summer"
            ) : panel === "wishlist" ? (
              "Your wishlist"
            ) : panel === "account" ? (
              "Your account"
            ) : (
              <BrandName />
            )}
          </SheetTitle>
          <SheetDescription className="sr-only">
            {panel === "search"
              ? "Search the KALISTÉA collection"
              : "Explore your KALISTÉA essentials"}
          </SheetDescription>
          {panel === "menu" && (
            <nav className="mobile-nav" aria-label="Mobile navigation">
              <Link
                to="/shop"
                onClick={() => {
                  setPanel("");
                }}
              >
                Shop all
              </Link>
              <Link
                to="/shop"
                search={{ edit: "new" }}
                onClick={() => {
                  setPanel("");
                }}
              >
                New arrivals
              </Link>
              <Link
                to="/campaigns"
                onClick={() => {
                  setPanel("");
                }}
              >
                Collections
              </Link>
              <Link
                to="/shop"
                search={{ category: "Swimwear" }}
                onClick={() => {
                  setPanel("");
                }}
              >
                Swimwear
              </Link>
              <Link
                to="/shop"
                search={{ category: "Resortwear" }}
                onClick={() => {
                  setPanel("");
                }}
              >
                Resortwear
              </Link>
              <Link
                to="/sustainability"
                onClick={() => {
                  setPanel("");
                }}
              >
                Sustainability
              </Link>
              <Link
                to="/story"
                onClick={() => {
                  setPanel("");
                }}
              >
                About us
              </Link>
              <Button
                variant="fashionIcon"
                className="justify-start p-0 text-base"
                onClick={() => {
                  setPanel("wishlist");
                }}
              >
                Wishlist
              </Button>
              <Button
                variant="fashionIcon"
                className="justify-start p-0 text-base"
                onClick={() => {
                  setPanel("account");
                }}
              >
                Account
              </Button>
            </nav>
          )}
          {panel === "search" && (
            <>
              <input
                className="search-input"
                aria-label="Search products"
                placeholder="Search swimwear, styles, colours…"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                }}
              />
              <p className="text-[10px] text-muted-foreground mt-6">
                {query.length === 0 ? "THE SUMMER ESSENTIALS" : `${searchResults.length} RESULTS`}
              </p>
              {searchResults.map((product) => (
                <Link
                  className="search-result"
                  key={product.id}
                  to="/product/$id"
                  params={{ id: product.id }}
                  onClick={() => {
                    setPanel("");
                  }}
                >
                  <img src={product.image} alt={product.name} />
                  <div>
                    <p className="text-xs">{product.name}</p>
                    <p className="text-[11px] text-muted-foreground mt-2">
                      {formatPrice(product.price)} · {product.color}
                    </p>
                  </div>
                  <ArrowRight className="ml-auto size-4" strokeWidth={1} />
                </Link>
              ))}
              {searchResults.length === 0 && (
                <p className="text-sm mt-8">No pieces found. Try “bikini” or “ivory”.</p>
              )}
            </>
          )}
          {panel === "wishlist" && (
            <>
              {favorites.length === 0 ? (
                <div className="empty-state">
                  <Heart className="mx-auto size-8" strokeWidth={1} />
                  <p>
                    A little summer, saved for later.
                    <br />
                    Your wishlist is waiting for your favourites.
                  </p>
                  <Button asChild variant="fashion">
                    <Link
                      to="/shop"
                      onClick={() => {
                        setPanel("");
                      }}
                    >
                      EXPLORE THE COLLECTION
                    </Link>
                  </Button>
                </div>
              ) : (
                products
                  .filter((product) => favorites.includes(product.id))
                  .map((product) => (
                    <Link
                      className="search-result"
                      key={product.id}
                      to="/product/$id"
                      params={{ id: product.id }}
                      onClick={() => {
                        setPanel("");
                      }}
                    >
                      <img src={product.image} alt={product.name} />
                      <div>
                        <p>{product.name}</p>
                        <p className="mt-2 text-xs">{formatPrice(product.price)}</p>
                      </div>
                    </Link>
                  ))
              )}
            </>
          )}
          {panel === "account" && (
            <div className="empty-state">
              <User className="mx-auto size-8" strokeWidth={1} />
              <p>
                Something beautiful is on the horizon.
                <br />
                Account access will be available when our store launches.
              </p>
              <Button asChild variant="fashion">
                <Link
                  to="/shop"
                  onClick={() => {
                    setPanel("");
                  }}
                >
                  KEEP EXPLORING
                </Link>
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}

export function StorePanels(): ReactElement {
  const { items, bagOpen, setBagOpen, changeQuantity, removeItem } = useStore();
  const subtotal = bagSubtotal(items);
  const [checkoutNotice, setCheckoutNotice] = useState(false);
  return (
    <Sheet open={bagOpen} onOpenChange={setBagOpen}>
      <SheetContent className="w-full sm:max-w-md p-7">
        <div className="panel-content">
          <SheetTitle className="panel-title">
            Your bag{" "}
            <span className="text-sm">
              ({items.reduce((total, item) => total + item.quantity, 0)})
            </span>
          </SheetTitle>
          <SheetDescription className="sr-only">
            Review your selected pieces, sizes, and quantities
          </SheetDescription>
          {items.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag className="mx-auto size-8" strokeWidth={1} />
              <p>
                Sun-filled days start here.
                <br />
                Your bag is currently empty.
              </p>
              <Button asChild variant="fashion">
                <Link
                  to="/shop"
                  onClick={() => {
                    setBagOpen(false);
                  }}
                >
                  DISCOVER YOUR SUMMER
                </Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="bag-items">
                {items.map((item) => {
                  const product = products.find((candidate) => candidate.id === item.productId);
                  if (product === undefined) {
                    return null;
                  }
                  return (
                    <article className="bag-item" key={`${item.productId}-${item.size}`}>
                      <img src={product.image} alt={product.name} />
                      <div>
                        <h3>{product.name}</h3>
                        <p>
                          {product.color} / Size {item.size}
                        </p>
                        <span className="text-xs">
                          {formatPrice(product.price * item.quantity)}
                        </span>
                        <div className="flex items-center mt-3 gap-2">
                          <Button
                            variant="fashionIcon"
                            size="icon"
                            aria-label={`Decrease ${product.name} quantity`}
                            disabled={item.quantity === 1}
                            onClick={() => {
                              changeQuantity(item.productId, item.size, -1);
                            }}
                          >
                            <Minus strokeWidth={1} />
                          </Button>
                          <span className="text-xs">{item.quantity}</span>
                          <Button
                            variant="fashionIcon"
                            size="icon"
                            aria-label={`Increase ${product.name} quantity`}
                            onClick={() => {
                              changeQuantity(item.productId, item.size, 1);
                            }}
                          >
                            <Plus strokeWidth={1} />
                          </Button>
                          <Button
                            variant="fashionIcon"
                            size="sm"
                            className="ml-auto text-[9px] underline"
                            onClick={() => {
                              removeItem(item.productId, item.size);
                            }}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
              <div className="bag-footer">
                <p className="text-[11px] leading-relaxed" role="status">
                  {shippingMessage(subtotal)}
                </p>
                <div className="bag-subtotal">
                  <span>SUBTOTAL</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="text-[10px] text-muted-foreground mb-4">
                  Shipping and taxes calculated at checkout.
                </p>
                <Button
                  variant="fashion"
                  className="w-full"
                  onClick={() => {
                    setCheckoutNotice(true);
                  }}
                >
                  CHECKOUT <ArrowRight strokeWidth={1} />
                </Button>
                {checkoutNotice && (
                  <p role="status" className="text-xs text-muted-foreground mt-4 leading-relaxed">
                    This is a preview shopping bag. Payments are not connected and no order will be
                    placed.
                  </p>
                )}
                <Button asChild variant="fashionIcon" className="w-full mt-2 text-[10px]">
                  <Link
                    to="/shop"
                    onClick={() => {
                      setBagOpen(false);
                    }}
                  >
                    CONTINUE SHOPPING
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function StoreFooter(): ReactElement {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState(false);
  return (
    <>
      <section className="newsletter">
        <div>
          <span className="eyebrow">LET THE GOOD DAYS FIND YOU</span>
          <h2 className="mt-3">Join the summer list.</h2>
          <p>
            New collections, quiet escapes and stories from the world of <BrandName />. A little
            sunshine, delivered.
          </p>
        </div>
        <form
          className="newsletter-form"
          onSubmit={(event) => {
            event.preventDefault();
            setNotice(true);
          }}
        >
          <div className="newsletter-input">
            <input
              required
              type="email"
              aria-label="Your email address"
              placeholder="Your email address"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
              }}
            />
            <Button variant="fashionIcon" type="submit" className="text-[10px]">
              SUBSCRIBE <ArrowRight strokeWidth={1} />
            </Button>
          </div>
          <p className="text-[9px] mt-3 text-muted-foreground" role="status">
            {notice
              ? "The summer list opens at launch. Your email has not been saved or sent."
              : "By subscribing, you agree to our Privacy Policy."}
          </p>
        </form>
      </section>
      <footer className="footer">
        <div className="footer-columns">
          <div className="footer-brand">
            <Link to="/" className="wordmark">
              KALISTÉA
            </Link>
            <p>
              For the sun. For the sea.
              <br />
              For the way you feel.
            </p>
          </div>
          <div>
            <h3>SHOP</h3>
            <ul>
              {[
                "New Arrivals",
                "Swimwear",
                "Bikini Tops",
                "Bikini Bottoms",
                "One-Pieces",
                "Resortwear",
              ].map((category) => (
                <li key={category}>
                  <Link
                    to="/shop"
                    search={category === "New Arrivals" ? { edit: "new" } : { category }}
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>
              THE WORLD OF <BrandName />
            </h3>
            <ul>
              <li>
                <Link to="/story">About Us</Link>
              </li>
              <li>
                <Link to="/sustainability">Sustainability</Link>
              </li>
              <li>
                <Link to="/campaigns">The Summer Journal</Link>
              </li>
              <li>
                <Link to="/campaigns">Campaigns</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>HERE TO HELP</h3>
            <ul>
              {["Contact", "Shipping & Delivery", "Returns & Exchanges", "Size Guide", "FAQ"].map(
                (label) => (
                  <li key={label}>
                    <Link
                      to="/info/$slug"
                      params={{
                        slug: label.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-"),
                      }}
                    >
                      {label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div>
            <h3>FIND US ELSEWHERE</h3>
            <ul>
              <li>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                  Instagram ↗
                </a>
              </li>
              <li>
                <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
                  Pinterest ↗
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
                  TikTok ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>
            <select aria-label="Delivery country" defaultValue="United States">
              <option>United States</option>
              <option>France</option>
              <option>United Kingdom</option>
              <option>Australia</option>
            </select>
            <span>USD $</span>
          </div>
          <div>
            <span>
              © 2026 <BrandName /> Swim
            </span>
            <Link to="/info/$slug" params={{ slug: "privacy-policy" }}>
              Privacy Policy
            </Link>
            <Link to="/info/$slug" params={{ slug: "terms" }}>
              Terms
            </Link>
            <Link to="/info/$slug" params={{ slug: "cookie-policy" }}>
              Cookies
            </Link>
          </div>
          <span>DESIGNED FOR ENDLESS SUMMER</span>
        </div>
      </footer>
    </>
  );
}
