import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Lookbook } from "@/components/store/editorial";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";
import campaign from "@/assets/solea-campaign.jpg.asset.json";
export const Route = createFileRoute("/campaigns")({
  head: () =>
    pageHead(
      "The summer diary",
      "Explore SOLÉA's coastal campaign and summer lookbook. Quiet escapes, sun-filled days and effortless swimwear.",
    ),
  component: Campaigns,
});
function Campaigns() {
  return (
    <>
      <section className="editorial-band">
        <img
          className="editorial-image"
          src={campaign.url}
          alt="The coastal collection — SOLÉA summer campaign"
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
