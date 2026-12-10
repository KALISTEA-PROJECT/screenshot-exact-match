import { useState } from "react";
import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandText } from "@/components/store/brand-name";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import marketDuo from "@/assets/photos/market-duo.jpg";
import marketFruit from "@/assets/photos/market-fruit.jpg";
import mirrorDuo from "@/assets/photos/mirror-duo.jpg";
import sunsetBoard from "@/assets/photos/sunset-board.jpg";
import terracottaDuo from "@/assets/photos/terracotta-duo.jpg";
import yellowScooter from "@/assets/photos/yellow-scooter.jpg";
import palmShore from "@/assets/photos/palm-shore.jpg";
import cacaoCoconut from "@/assets/photos/cacao-coconut.jpg";
import terracottaShells from "@/assets/photos/terracotta-shells.jpg";

export const principles: readonly { readonly title: string; readonly copy: string }[] = [
  {
    title: "RESPONSIBLE MATERIALS",
    copy: "Selected recycled and considered fabrics. A gentler footprint, a beautiful feel.",
  },
  {
    title: "MADE TO LAST",
    copy: "Timeless silhouettes, thoughtful construction. Designed beyond a single season.",
  },
  {
    title: "CONSCIOUS PACKAGING",
    copy: "Less of what you don't need. Thoughtful packaging without unnecessary waste.",
  },
  {
    title: "TRANSPARENT DESIGN",
    copy: "A considered approach, with clear information on materials, care and impact.",
  },
];
export function IntentionSection(): ReactElement {
  return (
    <section className="intention">
      <div className="intention-heading">
        <span className="eyebrow">A MORE CONSIDERED KIND OF SUMMER</span>
        <h2>Designed with intention.</h2>
        <p>
          We believe beautiful swimwear should be made thoughtfully. From considered materials to
          durable construction, every piece is designed with longevity in mind.
        </p>
      </div>
      <div className="intention-grid">
        {principles.map((principle, index) => (
          <article key={principle.title}>
            <span>0{index + 1}</span>
            <h3>{principle.title}</h3>
            <p>{principle.copy}</p>
          </article>
        ))}
      </div>
      <div className="text-center">
        <Link to="/sustainability" className="text-link">
          OUR APPROACH TO SUSTAINABILITY <ArrowRight className="size-4" strokeWidth={1} />
        </Link>
      </div>
    </section>
  );
}
const islandStories = [
  {
    title: "Our Story",
    image: palmShore,
    alt: "Laughing on a palm-lined beach",
    copy: "Born from long summers on the Greek islands, KALISTÉA carries the light, the salt and the slow rhythm of the Aegean into every piece.",
  },
  {
    title: "Sustainability",
    image: cacaoCoconut,
    alt: "Resting on the sand in a cacao underwire bikini",
    copy: "We choose considered fabrics and timeless cuts, designing pieces to be worn summer after summer rather than for a single season.",
  },
  {
    title: "Ethics",
    image: terracottaShells,
    alt: "A terracotta bandeau among seashells",
    copy: "We believe in responsibility beyond the product: fair partnerships, clear information and respect for the sea that inspires us.",
  },
];
export function IslandsSection(): ReactElement {
  return (
    <section className="islands">
      <div className="islands-heading">
        <h2>Where Greek islands kiss the skin</h2>
        <p>Inspired by Greece, designed for the sea</p>
      </div>
      <div className="islands-grid">
        {islandStories.map((story) => (
          <article key={story.title}>
            <img src={story.image} alt={story.alt} loading="lazy" />
            <h3>{story.title}</h3>
            <p>
              <BrandText text={story.copy} />
            </p>
          </article>
        ))}
      </div>
      <div className="islands-action">
        <Button variant="fashionOutline" className="px-12" asChild>
          <Link to="/story">LEARN MORE</Link>
        </Button>
      </div>
    </section>
  );
}
export function Lookbook(): ReactElement {
  const [image, setImage] = useState<string | null>(null);
  const shots = [
    { src: sunsetBoard, alt: "A surfboard silhouette against the evening sea" },
    { src: mirrorDuo, alt: "Cacao and sky blue sets at the beach house" },
    { src: marketFruit, alt: "Picking fruit at a roadside market" },
    { src: yellowScooter, alt: "A ride along the coast road on a yellow scooter" },
    { src: terracottaDuo, alt: "A slow afternoon in warm earth tones" },
    { src: marketDuo, alt: "Plum and coral bikinis beside the fruit stall" },
  ];
  return (
    <section className="section-shell">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE SUMMER DIARY · VOL. 01</span>
          <h2 className="section-title mt-3">Summer, unfiltered.</h2>
        </div>
        <Link to="/campaigns" className="text-link">
          THE LOOKBOOK <ArrowRight className="size-4" strokeWidth={1} />
        </Link>
      </div>
      <div className="lookbook-grid">
        {shots.map((shot) => (
          <Button
            variant="fashionIcon"
            key={shot.src}
            className="lookbook-shot"
            aria-label={`Open gallery: ${shot.alt}`}
            onClick={() => {
              setImage(shot.src);
            }}
          >
            <img src={shot.src} alt={shot.alt} loading="lazy" />
          </Button>
        ))}
      </div>
      <Dialog
        open={image !== null}
        onOpenChange={(open) => {
          if (!open) {
            setImage(null);
          }
        }}
      >
        <DialogContent className="gallery-content">
          <DialogTitle className="sr-only">Summer, unfiltered — KALISTÉA campaign</DialogTitle>
          <DialogDescription className="sr-only">
            Original summer campaign photography
          </DialogDescription>
          {image !== null && <img src={image} alt="KALISTÉA summer campaign enlarged" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
