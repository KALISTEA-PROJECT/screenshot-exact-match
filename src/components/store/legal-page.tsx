import type { ReactElement } from "react";
import { Link } from "@tanstack/react-router";
import { BrandText } from "@/components/store/brand-name";
import { legalDocuments, legalEmail, legalUpdated } from "@/lib/legal";
import type { LegalDocument } from "@/lib/legal";

function anchor(heading: string): string {
  return heading
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/gu, "-")
    .replaceAll(/(^-|-$)/gu, "");
}

/**
 * A legal or customer-care page: title band, a sticky menu of all policies and sections,
 * and the numbered policy text.
 *
 * @param props - The page settings.
 * @param props.document - The policy to show.
 * @returns The legal page.
 */
export function LegalPage({ document }: { readonly document: LegalDocument }): ReactElement {
  return (
    <>
      <header className="legal-header">
        <p className="legal-kicker">CUSTOMER CARE · LEGAL</p>
        <h1>{document.title}</h1>
        <p className="legal-updated">Last updated {legalUpdated}</p>
      </header>
      <div className="legal-layout">
        <aside className="legal-aside">
          <nav aria-label="Policies">
            <p className="legal-aside-title">POLICIES</p>
            <ul>
              {legalDocuments.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/info/$slug"
                    params={{ slug: item.slug }}
                    className={item.slug === document.slug ? "active" : ""}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="On this page" className="legal-toc">
            <p className="legal-aside-title">ON THIS PAGE</p>
            <ol>
              {document.sections.map((section) => (
                <li key={section.heading}>
                  <a href={`#${anchor(section.heading)}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="legal-content">
          <p className="legal-intro">
            <BrandText text={document.intro} />
          </p>
          {document.sections.map((section, index) => (
            <section key={section.heading} id={anchor(section.heading)} className="legal-section">
              <span className="legal-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <BrandText text={paragraph} />
                  </p>
                ))}
                {section.list !== undefined && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>
                        <BrandText text={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
          <div className="legal-help">
            <p>Still have a question?</p>
            <a href={`mailto:${legalEmail}`}>{legalEmail}</a>
            <Link to="/info/$slug" params={{ slug: "contact" }}>
              Contact us
            </Link>
          </div>
        </article>
      </div>
    </>
  );
}
