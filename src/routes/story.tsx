import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";
import { BrandName } from "@/components/store/brand-name";
import { PhotoSpread } from "@/components/store/photo-spread";
import beachHouse from "@/assets/photos/beach-house.jpg";
import fruitSarong from "@/assets/photos/fruit-sarong.jpg";
import mirrorDuo from "@/assets/photos/mirror-duo.jpg";
import noirWall from "@/assets/photos/noir-wall.jpg";
import palmShore from "@/assets/photos/palm-shore.jpg";
import sunsetBoard from "@/assets/photos/sunset-board.jpg";
import terracottaShells from "@/assets/photos/terracotta-shells.jpg";
import scooterRide from "@/assets/photos/scooter-ride.mp4";

export const Route = createFileRoute("/story")({
  head: () =>
    pageHead(
      "About Us",
      "Born between the ocean and the city. Meet KALISTÉA: our story, our values and the way we design swimwear.",
    ),
  component: Story,
});

const figures: ReadonlyArray<{
  readonly value: string;
  readonly label: string;
  readonly note: string;
}> = [
  { value: "2021", label: "THE YEAR WE BEGAN", note: "One sketchbook and a summer by the sea." },
  { value: "12", label: "CORE SILHOUETTES", note: "Shapes we return to, season after season." },
  {
    value: "9",
    label: "FITTINGS FOR EVERY NEW SHAPE",
    note: "Tried in motion until it feels right.",
  },
  {
    value: "2",
    label: "CONSIDERED COLLECTIONS A YEAR",
    note: "Time to design with care, not haste.",
  },
];

const values: ReadonlyArray<{ readonly title: string; readonly copy: string }> = [
  {
    title: "FIT COMES FIRST",
    copy: "Every shape is tried in motion, in water and in the sun before it earns a place in the collection.",
  },
  {
    title: "QUIETLY TIMELESS",
    copy: "Clean lines and coastal shades, made to mix with the pieces you already love.",
  },
  {
    title: "FEWER, BETTER",
    copy: "Small, focused collections designed to be worn for many summers.",
  },
];

const milestones: ReadonlyArray<{ readonly year: string; readonly copy: string }> = [
  { year: "2021", copy: "Camille Aravelle sketches the first triangle top in a Marseille studio." },
  { year: "2022", copy: "The debut capsule: four silhouettes in cacao and ivory." },
  { year: "2024", copy: "The collection grows to include one-pieces and linen resortwear." },
  { year: "2026", copy: "The new swim edit arrives, with our warmest palette yet." },
];

function Story(): ReactElement {
  return (
    <>
      <section className="about-hero">
        <PhotoSpread
          priority
          photos={[
            { src: beachHouse, alt: "Standing in the doorway of the KALISTÉA beach house" },
            { src: palmShore, alt: "Laughing on a palm-lined beach" },
            { src: mirrorDuo, alt: "Two friends in cacao and sky blue swimwear" },
          ]}
        />
        <div className="about-hero-copy">
          <span className="eyebrow">ABOUT US</span>
          <h1>
            Born between the ocean <i>and the city.</i>
          </h1>
        </div>
      </section>
      <section className="about-intro">
        <span className="eyebrow">OUR STORY</span>
        <h2>For the days that stay with you.</h2>
        <p>
          The warm stone beneath your feet. A dip before breakfast. The soft light of a day without
          plans. <BrandName /> began with the feeling of those moments, and the wish to carry them
          with us.
        </p>
      </section>
      <section className="story-band">
        <img
          src={fruitSarong}
          alt="A cacao bikini, a sarong and an armful of fruit"
          loading="lazy"
        />
        <div className="story-copy">
          <span className="eyebrow">A NOTE FROM OUR FOUNDER</span>
          <h2>
            Less, <i>but better.</i>
          </h2>
          <p>
            &ldquo;I wanted swimwear that felt as natural as the places that inspired it.
            Understated, confident and thoughtfully feminine. Something you put on in the morning
            and forget you are wearing.&rdquo;
          </p>
          <span className="eyebrow">CAMILLE ARAVELLE · FOUNDER &amp; CREATIVE DIRECTOR</span>
        </div>
      </section>
      <section className="about-numbers">
        <img src={sunsetBoard} alt="Carrying a surfboard beneath a palm at sunset" loading="lazy" />
        <div className="about-numbers-copy">
          <span className="eyebrow">
            <BrandName /> IN NUMBERS
          </span>
          <h2>
            Small figures, <i>great care.</i>
          </h2>
          <dl className="about-figures">
            {figures.map((figure) => (
              <div key={figure.label}>
                <dt>{figure.label}</dt>
                <dd className="about-figure-value">{figure.value}</dd>
                <dd className="about-figure-note">{figure.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="intention">
        <div className="intention-heading">
          <span className="eyebrow">WHAT WE BELIEVE</span>
          <h2>The way we design.</h2>
        </div>
        <div className="intention-grid about-values">
          {values.map((value, index) => (
            <article key={value.title}>
              <span>0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.copy}</p>
            </article>
          ))}
        </div>
        <div className="text-center">
          <Link to="/sustainability" className="text-link">
            OUR APPROACH TO SUSTAINABILITY <ArrowRight className="size-4" strokeWidth={1} />
          </Link>
        </div>
      </section>
      <section className="section-shell about-journey">
        <div className="about-journey-images">
          <img src={noirWall} alt="A black triangle top in the evening light" loading="lazy" />
          <img
            src={terracottaShells}
            alt="A terracotta bikini before a curtain of shells"
            loading="lazy"
          />
        </div>
        <div>
          <span className="eyebrow">THE JOURNEY</span>
          <h2 className="section-title mt-3">Summer by summer.</h2>
          <ol className="about-timeline">
            {milestones.map((milestone) => (
              <li key={milestone.year}>
                <span>{milestone.year}</span>
                <p>{milestone.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="about-film">
        <video
          src={scooterRide}
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label="Film: setting off along the coast road on a yellow scooter"
        />
        <div>
          <span className="eyebrow">A SHORT FILM</span>
          <h2 className="section-title mt-3">
            Take the <i>long way.</i>
          </h2>
          <p>Swimsuit on, shirt thrown over, nowhere to be before sunset.</p>
        </div>
      </section>
      <section className="about-closing">
        <h2>
          Made for <i>your summer.</i>
        </h2>
        <Button variant="fashion" asChild>
          <Link to="/shop" search={{ edit: "new" }}>
            SHOP NEW ARRIVALS <ArrowRight strokeWidth={1} />
          </Link>
        </Button>
        <p>
          <BrandName /> is a concept brand. People, dates and figures on this page are fictional.
        </p>
      </section>
    </>
  );
}
