import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products } from "@/data/catalog";

type Panel = "search" | "wishlist" | "bag" | null;
interface StorefrontState {
  saved: string[];
  toggleSaved: (id: string) => void;
  panel: Panel;
  setPanel: (panel: Panel) => void;
  preview: string | null;
  setPreview: (id: string | null) => void;
}
const Context = createContext<StorefrontState | null>(null);
export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem("orca-wishlist") ?? "[]");
      if (Array.isArray(value))
        setSaved(
          value.filter(
            (id): id is string =>
              typeof id === "string" && products.some((product) => product.id === id),
          ),
        );
    } catch {
      /* Ignore corrupt or unavailable browser storage. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("orca-wishlist", JSON.stringify(saved));
      } catch {
        /* The wishlist remains usable without persistence. */
      }
    }
  }, [saved, ready]);
  function toggleSaved(id: string) {
    setSaved((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }
  return (
    <Context.Provider value={{ saved, toggleSaved, panel, setPanel, preview, setPreview }}>
      {children}
    </Context.Provider>
  );
}
export function useStorefront() {
  const state = useContext(Context);
  if (!state) throw new Error("Storefront provider required");
  return state;
}
