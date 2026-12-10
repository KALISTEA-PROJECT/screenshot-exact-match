import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { BrandName, BrandText } from "@/components/store/brand-name";
const pages: readonly { readonly slug: string; readonly title: string; readonly text: string }[] = [
  {
    slug: "contact",
    title: "Here for you.",
    text: "Our customer care team will be available when KALISTÉA launches. Contact details will appear here before the store opens.",
  },
  {
    slug: "shipping-delivery",
    title: "Shipping & delivery",
    text: "Complimentary express shipping on orders over $250. This is a preview collection; orders cannot currently be placed. Delivery locations, timeframes and shipping rates will be published before launch.",
  },
  {
    slug: "returns-exchanges",
    title: "Returns & exchanges",
    text: "We want you to love your KALISTÉA pieces. Our full returns and exchanges policy will be published before the store opens. No purchases or returns are processed in this preview.",
  },
  {
    slug: "size-guide",
    title: "Find your fit.",
    text: "Our sample collection offers XS, S, M, L and XL. Open the size guide on any product page to view sample measurements. Final measurements will be confirmed before launch.",
  },
  {
    slug: "faq",
    title: "A few good answers.",
    text: "Can I place an order? Not yet — this is a preview collection. Are payments connected? No. Are the products real? These are sample products for the KALISTÉA concept. You can explore the collection, try the bag and save pieces to your wishlist during your visit.",
  },
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    text: "This preview does not accept payments, create customer accounts or save newsletter subscriptions. Your shopping bag and wishlist exist only during your current visit. A full privacy policy will be published before launch.",
  },
  {
    slug: "terms",
    title: "Terms of use",
    text: "KALISTÉA is a fictional swimwear concept. Prices, sizing, photography and product descriptions are illustrative. No sales contract is created by using the preview shopping bag. Full terms of sale will be available before launch.",
  },
  {
    slug: "cookie-policy",
    title: "Cookie policy",
    text: "The KALISTÉA preview shopping bag does not use browser storage or cookies. Hosting services may use essential operational technologies. A complete cookie policy will be confirmed before launch.",
  },
];
export const Route = createFileRoute("/info/$slug")({
  loader: ({ params }) =>
    pages.find((page) => page.slug === params.slug) ?? {
      slug: params.slug,
      title: "A little more information",
      text: "More from the world of KALISTÉA will be available soon.",
    },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Information",
      loaderData?.text ?? "Customer care and information from KALISTÉA Swim.",
    ),
  component: Information,
});
function Information() {
  const page = Route.useLoaderData();
  return (
    <section className="information-page">
      <span className="eyebrow">
        <BrandName /> · HERE TO HELP
      </span>
      <h1>{page.title}</h1>
      <p>
        <BrandText text={page.text} />
      </p>
    </section>
  );
}
