import { createFileRoute } from "@tanstack/react-router";
import { IntentionSection } from "@/components/store/editorial";
import { pageHead } from "@/lib/page-head";
import editorial from "@/assets/solea-editorial.jpg.asset.json";
export const Route = createFileRoute("/sustainability")({
  head: () =>
    pageHead(
      "Designed with intention",
      "Discover SOLÉA's considered approach to responsible materials, lasting design and conscious packaging.",
    ),
  component: Sustainability,
});
function Sustainability() {
  return (
    <>
      <section className="editorial-band">
        <img
          className="editorial-image"
          src={editorial.url}
          alt="A quiet coastline — inspiration for a considered kind of summer"
        />
        <div className="editorial-copy">
          <span className="eyebrow">THE SOLÉA PHILOSOPHY</span>
          <h1 className="section-title">
            A lighter footprint.
            <br />
            <i>A lasting feeling.</i>
          </h1>
          <p className="mt-6">
            Beautiful pieces. Thoughtful choices. A more considered relationship with the places we
            love.
          </p>
        </div>
      </section>
      <IntentionSection />
      <section className="information-page">
        <h2>Progress, not perfection.</h2>
        <p>
          Our intention is to make thoughtful choices at every stage, from the first sketch to the
          final stitch. We favour timeless forms, careful construction and pieces you can love for
          longer.
        </p>
        <p>
          SOLÉA is a concept collection. Fabric composition, sourcing details and any certifications
          will be verified and published before products are offered for sale. Our intentions are
          not a substitute for verified impact.
        </p>
        <h2>Care is part of the story.</h2>
        <p>
          Rinse your swimwear in fresh water after each swim. Hand wash gently and dry in the shade.
          Small rituals keep your favourite pieces beautiful, season after season.
        </p>
      </section>
    </>
  );
}
