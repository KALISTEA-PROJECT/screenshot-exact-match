import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import campaign from "@/assets/kalistea-campaign.jpg";
export const Route = createFileRoute("/story")({
  head: () =>
    pageHead(
      "The KALISTÉA story",
      "Born between the ocean and the city. Discover the inspiration behind KALISTÉA's timeless, effortless swimwear.",
    ),
  component: Story,
});
function Story() {
  return (
    <>
      <section className="story-band">
        <img src={campaign} alt="The coastal world of KALISTÉA" />
        <div className="story-copy">
          <span className="eyebrow">THE ART OF SUMMER</span>
          <h1 className="section-title">
            KALISTÉA.
            <br />
            <i>A feeling of summer.</i>
          </h1>
          <p className="mt-6">
            Born between the ocean and the city, our collections are designed for movement,
            confidence and effortless summer days.
          </p>
        </div>
      </section>
      <section className="information-page">
        <h2>For the days that stay with you.</h2>
        <p>
          The warm stone beneath your feet. A dip before breakfast. The soft light of a day without
          plans. KALISTÉA began with the feeling of those moments — and the wish to carry them with
          us.
        </p>
        <p>
          We create considered swim silhouettes that feel as natural as the places that inspire
          them. Understated, confident and thoughtfully feminine. Because your best summer is the
          one that feels like you.
        </p>
        <h2>Less, but better.</h2>
        <p>
          Clean lines. A palette drawn from coastlines. A focus on fit and the way a piece feels. We
          believe the most beautiful things don't need to shout.
        </p>
      </section>
    </>
  );
}
