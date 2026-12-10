import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { BrandName, BrandText } from "@/components/store/brand-name";
import { ContactPage } from "@/components/store/contact-page";
import { LegalPage } from "@/components/store/legal-page";
import { findLegalDocument } from "@/lib/legal";
const pages: readonly { readonly slug: string; readonly title: string; readonly text: string }[] = [
  {
    slug: "contact",
    title: "Contact Us",
    text: "Need to reach us? Write to the KALISTÉA team at info@kalisteaswimwear.com or on Instagram @kalisteaswim.",
  },
  {
    slug: "size-guide",
    title: "Find your fit.",
    text: "Our sample collection offers sizes S, M and L. Open the size guide on any product page to view sample measurements. Final measurements will be confirmed before launch.",
  },
  {
    slug: "faq",
    title: "A few good answers.",
    text: "Can I place an order? Not yet — this is a preview collection. Are payments connected? No. Are the products real? These are sample products for the KALISTÉA concept. You can explore the collection, try the bag and save pieces to your wishlist during your visit.",
  },
  {
    slug: "cookie-policy",
    title: "Cookie policy",
    text: "The KALISTÉA preview shopping bag does not use browser storage or cookies. Hosting services may use essential operational technologies. A complete cookie policy will be confirmed before launch.",
  },
];
export const Route = createFileRoute("/info/$slug")({
  loader: ({ params }) => {
    const legal = findLegalDocument(params.slug);
    if (legal !== undefined) {
      return { slug: legal.slug, title: legal.title, text: legal.intro };
    }
    return (
      pages.find((page) => page.slug === params.slug) ?? {
        slug: params.slug,
        title: "A little more information",
        text: "More from the world of KALISTÉA will be available soon.",
      }
    );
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
  if (page.slug === "contact") {
    return <ContactPage />;
  }
  const legal = findLegalDocument(page.slug);
  if (legal !== undefined) {
    return <LegalPage document={legal} />;
  }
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
