import { Fragment } from "react";
import type { ReactElement } from "react";

const brand = "KALISTÉA";

export function BrandName(): ReactElement {
  return <span className="brand-name">{brand}</span>;
}

export function BrandText({ text }: { text: string }): ReactElement {
  const parts = text.split(brand);
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <BrandName />}
          {part}
        </Fragment>
      ))}
    </>
  );
}
