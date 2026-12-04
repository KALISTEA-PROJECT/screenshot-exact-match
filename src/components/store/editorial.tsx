import { useState } from "react";
import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import campaign from "@/assets/solea-campaign.jpg.asset.json";
import editorial from "@/assets/solea-editorial.jpg.asset.json";
import { products } from "@/lib/catalog";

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
export function Lookbook(): ReactElement {
  const [image, setImage] = useState<string | null>(null);
  const shots = [
    { src: campaign.url, alt: "SOLÉA summer campaign by the Mediterranean sea" },
    { src: editorial.url, alt: "An unhurried afternoon by the water" },
    { src: products[3]?.image ?? campaign.url, alt: "The Isla bandeau in warm terracotta" },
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
          <DialogTitle className="sr-only">Summer, unfiltered — SOLÉA campaign</DialogTitle>
          <DialogDescription className="sr-only">
            Original summer campaign photography
          </DialogDescription>
          {image !== null && <img src={image} alt="SOLÉA summer campaign enlarged" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}
