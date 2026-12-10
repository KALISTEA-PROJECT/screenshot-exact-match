import { createFileRoute, Link } from "@tanstack/react-router";
import { Send, Truck } from "lucide-react";
import type { ReactElement } from "react";
import { pageHead } from "@/lib/page-head";
import { BrandName } from "@/components/store/brand-name";
import logo from "@/assets/logo.png";
import founderChildhood from "@/assets/photos/founder-childhood.jpg";
import cacaoCoconut from "@/assets/photos/cacao-coconut.jpg";
import palmShore from "@/assets/photos/palm-shore.jpg";
import sunsetBoard from "@/assets/photos/sunset-board.jpg";

export const Route = createFileRoute("/story")({
  head: () =>
    pageHead(
      "About Us",
      "Meet Melina, the founder of KALISTÉA: swimwear inspired by the Greek islands, crafted in Greece from ECONYL® regenerated nylon.",
    ),
  component: Story,
});

function Story(): ReactElement {
  return (
    <>
      <header className="about-header">
        <img src={logo} alt="" className="about-header-logo" />
        <h1>ABOUT US</h1>
        <nav className="about-index" aria-label="On this page">
          <a href="#founder">01 The Founder</a>
          <a href="#story">02 The Story</a>
          <a href="#ethics">03 Sustainability &amp; Ethics</a>
        </nav>
      </header>

      <section className="founder" id="founder">
        <div className="founder-collage">
          <img
            className="founder-photo"
            src={cacaoCoconut}
            alt="Sitting on the sand by the sea in a cacao bikini"
          />
          <figure className="founder-postcard">
            <img
              src={founderChildhood}
              alt="Melina as a little girl on a Greek beach"
              loading="lazy"
            />
            <figcaption>Greece, every summer</figcaption>
          </figure>
        </div>
        <div className="founder-letter">
          <span className="chapter-number">01</span>
          <p className="chapter-eyebrow">BEHIND THE BRAND · THE FOUNDER</p>
          <span className="founder-rule" aria-hidden="true" />
          <h2>To Greece, with love.</h2>
          <p>Hi! I&apos;m Melina.</p>
          <p>
            Half Swiss, half Greek, I grew up in Switzerland, but a part of me has always belonged
            to Greece.
          </p>
          <p>
            I spent every summer of my childhood there, and it&apos;s where some of my happiest
            memories were made. Endless days by the sea, salty hair, sun-kissed skin and afternoons
            that slowly turned into evenings. There&apos;s something about Greek summers that has
            stayed with me ever since.
          </p>
          <p>
            As I&apos;ve grown older and travelled to different corners of the world, one thing has
            never changed: I feel most alive by the sea. In a bikini, with the sun on my skin and
            nowhere else I&apos;d rather be. It&apos;s where I feel the happiest, the freest and the
            most myself.
          </p>
          <p>
            My swimwear brand was born from a desire to share that feeling. To create beautiful
            pieces that carry a little of that summer magic, wherever life takes you.
          </p>
          <p>
            I hope they accompany you wherever the sun takes you and become part of your own
            beautiful summer memories.
          </p>
          <p>This brand is a little piece of who I am and, above all, my love letter to Greece.</p>
          <p className="founder-signoff">With love,</p>
          <p className="founder-signature">Melina Bovier</p>
        </div>
      </section>

      <section className="chapter" id="story">
        <div className="chapter-copy">
          <span className="chapter-number">02</span>
          <p className="chapter-eyebrow">
            THE WORLD OF <BrandName />
          </p>
          <h2>Where Greek islands kiss the skin.</h2>
          <p>
            Inspired by the Greek islands, slow summer days and a life spent by the sea,{" "}
            <BrandName /> brings a little of Greece into your summer wardrobe.
          </p>
          <p>
            Each swimsuit is named after a Greek island, released in limited quantities and comes
            with its own postcard, <em>Where Kalistéa Girls Go</em> — a little island guide with
            tips on where to swim, where to eat and which hidden gems to discover.
          </p>
          <p className="chapter-quote">
            A little piece of Greece to take with you, wherever the sun takes you.
          </p>
          <Link to="/shop" className="chapter-link">
            View all collections
          </Link>
        </div>
        <div className="chapter-arch">
          <img src={palmShore} alt="Laughing on a sunlit beach" loading="lazy" />
        </div>
      </section>

      <section className="chapter chapter-reverse" id="ethics">
        <div className="chapter-arch">
          <img src={sunsetBoard} alt="Carrying a surfboard into the sea at sunset" loading="lazy" />
        </div>
        <div className="chapter-copy">
          <span className="chapter-number">03</span>
          <p className="chapter-eyebrow">SUSTAINABILITY &amp; ETHICS</p>
          <h2>Beauty with intention.</h2>
          <p className="chapter-lead">Inspired by Greece, made for the sea.</p>
          <p>
            With the sea at the heart of <BrandName />, being mindful of how each piece is made is a
            natural part of the brand.
          </p>
          <p>
            Every swimsuit is crafted in Greece using ECONYL® regenerated nylon, a fibre made from
            nylon waste such as discarded fishing nets and fabric scraps, giving existing materials
            a second life without compromising on quality, comfort or style.
          </p>
          <p>
            By choosing to produce in Europe, <BrandName /> values local craftsmanship, quality and
            a more considered approach to production, while staying true to its Greek roots.
          </p>
          <p>
            Each design is produced in limited quantities to help minimise overproduction, with a
            focus on quality and timeless designs that can be worn season after season.
          </p>
          <Link to="/shop" search={{ edit: "new" }} className="chapter-link">
            Shop new arrivals
          </Link>
        </div>
      </section>

      <section className="about-services">
        <div>
          <Send strokeWidth={1.1} />
          <h3>HERE FOR YOU</h3>
          <p>
            Write to us on{" "}
            <a href="https://www.instagram.com/kalisteaswim/" target="_blank" rel="noreferrer">
              Instagram
            </a>{" "}
            or through our{" "}
            <Link to="/info/$slug" params={{ slug: "contact" }}>
              contact page
            </Link>
            .
          </p>
        </div>
        <div>
          <Truck strokeWidth={1.1} />
          <h3>FREE EXPRESS SHIPPING</h3>
          <p>On every order over $250.</p>
        </div>
      </section>
    </>
  );
}
