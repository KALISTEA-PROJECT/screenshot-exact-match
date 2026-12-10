import { createContext, useContext, useState } from "react";
import type { ReactNode, ReactElement } from "react";
import type { BagItem, Product } from "@/lib/catalog";

interface StoreState {
  readonly items: readonly BagItem[];
  readonly favorites: readonly string[];
  readonly bagOpen: boolean;
  readonly setBagOpen: (open: boolean) => void;
  readonly addItem: (product: Product, size: string, quantity?: number, color?: string) => void;
  readonly changeQuantity: (productId: string, size: string, difference: number) => void;
  readonly removeItem: (productId: string, size: string) => void;
  readonly toggleFavorite: (id: string) => void;
}
const StoreContext = createContext<StoreState | null>(null);
export function StoreProvider({ children }: { readonly children: ReactNode }): ReactElement {
  const [items, setItems] = useState<readonly BagItem[]>([]);
  const [favorites, setFavorites] = useState<readonly string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  function addItem(product: Product, size: string, quantity = 1, color?: string): void {
    setItems((current) => {
      const existing = current.find((item) => item.productId === product.id && item.size === size);
      if (existing !== undefined) {
        return current.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [
        ...current,
        color === undefined
          ? { productId: product.id, size, quantity }
          : { productId: product.id, size, quantity, color },
      ];
    });
    setBagOpen(true);
  }
  function changeQuantity(productId: string, size: string, difference: number): void {
    setItems((current) =>
      current.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: Math.max(1, item.quantity + difference) }
          : item,
      ),
    );
  }
  function removeItem(productId: string, size: string): void {
    setItems((current) =>
      current.filter((item) => item.productId !== productId || item.size !== size),
    );
  }
  function toggleFavorite(id: string): void {
    setFavorites((current) =>
      current.includes(id) ? current.filter((favorite) => favorite !== id) : [...current, id],
    );
  }
  return (
    <StoreContext.Provider
      value={{
        items,
        favorites,
        bagOpen,
        setBagOpen,
        addItem,
        changeQuantity,
        removeItem,
        toggleFavorite,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
export function useStore(): StoreState {
  const store = useContext(StoreContext);
  if (store === null) {
    throw new Error("Store controls must be used inside StoreProvider");
  }
  return store;
}
