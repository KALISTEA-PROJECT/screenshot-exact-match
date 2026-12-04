import { describe, expect, it } from "vitest";
import { products, bagSubtotal, shippingMessage } from "@/lib/catalog";
describe("Sample collection prices", () => {
  it("prices the Marea Triangle Bikini Top at $89", () => {
    expect(products.find((product) => product.id === "marea-triangle-top")?.price).toBe(89);
  });
  it("prices the Sol High-Rise Bikini Bottom at $79", () => {
    expect(products.find((product) => product.id === "sol-high-rise-bottom")?.price).toBe(79);
  });
  it("prices the Luna One-Piece at $149", () => {
    expect(products.find((product) => product.id === "luna-one-piece")?.price).toBe(149);
  });
  it("prices the Isla Bandeau Top at $95", () => {
    expect(products.find((product) => product.id === "isla-bandeau-top")?.price).toBe(95);
  });
  it("calculates totals using the selected quantity", () => {
    expect(
      bagSubtotal([
        { productId: "marea-triangle-top", size: "M", quantity: 2 },
        { productId: "sol-high-rise-bottom", size: "S", quantity: 1 },
      ]),
    ).toBe(257);
  });
  it("offers complimentary shipping only over $250", () => {
    expect(shippingMessage(251)).toContain("qualifies");
    expect(shippingMessage(250)).not.toContain("qualifies");
    expect(shippingMessage(165)).toContain("$85");
  });
});
