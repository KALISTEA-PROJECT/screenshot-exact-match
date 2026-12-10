import { useEffect, useState } from "react";
import type { ReactElement } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, Heart, Menu, Minus, Plus, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useStore } from "@/components/store/store-context";
import { BrandName } from "@/components/store/brand-name";
import { InstagramIcon, PaymentBadges } from "@/components/store/footer-icons";
import { products, formatPrice, bagSubtotal, shippingMessage, findVariant } from "@/lib/catalog";
import logo from "@/assets/logo.png";
import goldenPalms from "@/assets/photos/golden-palms.jpg";
import plumTriangle from "@/assets/photos/plum-triangle.jpg";
import terracottaDuo from "@/assets/photos/terracotta-duo.jpg";
import mirrorDuo from "@/assets/photos/mirror-duo.jpg";
import stripeKnitNight from "@/assets/photos/stripe-knit-night.jpg";
import marketDuo from "@/assets/photos/market-duo.jpg";
import noirWall from "@/assets/photos/noir-wall.jpg";
import skySurf from "@/assets/photos/sky-surf.jpg";

const instagramUrl = "https://www.instagram.com/kalisteaswim/";
const instagramPhotos = [
  { src: goldenPalms, alt: "Golden hour beneath the palms" },
  { src: plumTriangle, alt: "A plum triangle bikini by the sea" },
  { src: terracottaDuo, alt: "A slow afternoon in warm earth tones" },
  { src: mirrorDuo, alt: "Cacao and sky blue sets at the beach house" },
  { src: stripeKnitNight, alt: "A striped knit dress on the sand at night" },
  { src: marketDuo, alt: "Plum and coral bikinis beside the fruit stall" },
  { src: noirWall, alt: "A black triangle top in the evening light" },
  { src: skySurf, alt: "A sky blue bikini with a surfboard" },
];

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
            <Link to="/story">ABOUT US</Link>
            <Link to="/info/$slug" params={{ slug: "contact" }}>
              CONTACT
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
                Shop
              </Link>
              <Link
                to="/story"
                onClick={() => {
                  setPanel("");
                }}
              >
                About us
              </Link>
              <Link
                to="/info/$slug"
                params={{ slug: "contact" }}
                onClick={() => {
                  setPanel("");
                }}
              >
                Contact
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
                      <img src={findVariant(product, item.color).images[0]} alt={product.name} />
                      <div>
                        <h3>{product.name}</h3>
                        <p>
                          {item.size.includes("/")
                            ? item.size
                            : `${product.color} / Size ${item.size}`}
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
      <section className="insta-strip" aria-label="KALISTÉA on Instagram">
        <a className="insta-handle" href={instagramUrl} target="_blank" rel="noreferrer">
          @KALISTEASWIM
        </a>
        <div className="insta-track-window">
          <div className="insta-track">
            {[...instagramPhotos, ...instagramPhotos].map((photo, index) => (
              <a
                key={`${photo.src}-${index}`}
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                tabIndex={index < instagramPhotos.length ? 0 : -1}
                aria-hidden={index >= instagramPhotos.length}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="footer-hero">
          <Link to="/" className="footer-logo" aria-label="KALISTÉA home">
            <span className="footer-logo-name">KALISTÉA</span>
            <img src={logo} alt="" />
          </Link>
          <form
            className="footer-signup"
            onSubmit={(event) => {
              event.preventDefault();
              setNotice(true);
            }}
          >
            <h2>
              BECOME A <BrandName /> GIRL
            </h2>
            <p className="footer-signup-lead">Join our inner circle</p>
            <p>Get 10% off your first order + early access to drops</p>
            <div className="footer-signup-input">
              <input
                required
                type="email"
                aria-label="Your email address"
                placeholder="YOUR EMAIL"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                }}
              />
              <button type="submit">JOIN</button>
            </div>
            <p className="footer-signup-note" role="status">
              {notice
                ? "The inner circle opens at launch. Your email has not been saved or sent."
                : "By joining, you agree to our Privacy Policy."}
            </p>
          </form>
        </div>
        <div className="footer-columns">
          <div>
            <h3>Customer Care</h3>
            <ul>
              <li>
                <Link to="/info/$slug" params={{ slug: "contact" }}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/info/$slug" params={{ slug: "shipping-delivery" }}>
                  Shipping
                </Link>
              </li>
              <li>
                <Link to="/info/$slug" params={{ slug: "returns-exchanges" }}>
                  Returns
                </Link>
              </li>
              <li>
                <Link to="/info/$slug" params={{ slug: "refund-policy" }}>
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul>
              <li>
                <Link to="/info/$slug" params={{ slug: "privacy-policy" }}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/info/$slug" params={{ slug: "terms" }}>
                  T&amp;C
                </Link>
              </li>
              <li>
                <Link to="/info/$slug" params={{ slug: "terms-of-service" }}>
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Brand</h3>
            <ul>
              <li>
                <Link to="/story">About Us</Link>
              </li>
              <li>
                <Link to="/shop">Shop All</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Social</h3>
            <div className="footer-social">
              <a href={instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </div>
            <h3 className="footer-subheading">Payment</h3>
            <PaymentBadges />
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 <BrandName /> SWIM
          </span>
        </div>
      </footer>
    </>
  );
}
