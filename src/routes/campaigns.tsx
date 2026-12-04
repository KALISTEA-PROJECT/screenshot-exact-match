import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Lookbook } from "@/components/store/editorial";
import { PhotoSpread } from "@/components/store/photo-spread";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";
import marketFruit from "@/assets/photos/market-fruit.jpg";
import marketPlum from "@/assets/photos/market-plum.jpg";
export const Route = createFileRoute("/campaigns")({
  head: () =>
    pageHead(
      "The summer diary",
      "Explore KALISTÉA's coastal campaign and summer lookbook. Quiet escapes, sun-filled days and effortless swimwear.",
    ),
  component: Campaigns,
});
function Campaigns() {
  return (
    <>
      <section className="editorial-band">
        <PhotoSpread
          priority
          photos={[
            { src: marketPlum, alt: "The coastal collection — KALISTÉA summer campaign" },
            { src: marketFruit, alt: "Fresh fruit and warm shade at the market" },
          ]}
        />
        <div className="editorial-copy">
          <span className="eyebrow">SUMMER 2026 · VOL. 01</span>
          <h1 className="section-title">
            The coastal
            <br />
            <i>collection.</i>
          </h1>
          <p className="mt-5">Salt in the air. Sun on your skin. Nowhere else to be.</p>
          <Button variant="campaign" asChild>
            <Link to="/shop">
              SHOP THE COLLECTION <ArrowRight strokeWidth={1} />
            </Link>
          </Button>
        </div>
      </section>
      <Lookbook />
    </>
  );
}
