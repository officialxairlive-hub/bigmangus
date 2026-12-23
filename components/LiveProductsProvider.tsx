"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PRODUCTS } from "@/lib/products";
import { supabaseConfigured } from "@/lib/supabase";
import { fetchPublicProducts, type LiveProduct } from "@/lib/supabase-data";

type LiveProductsContextValue = {
  products: LiveProduct[];
  loaded: boolean;
  refresh: () => Promise<void>;
};

const LiveProductsContext = createContext<LiveProductsContextValue>({
  products: PRODUCTS,
  loaded: false,
  refresh: async () => {},
});

/**
 * Provides live studio-ready products from Supabase to every storefront surface.
 * Starts with the static PRODUCTS array so SSR & first paint are instant, then
 * syncs live edits from Supabase on mount and whenever the tab regains focus.
 */
export function LiveProductsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [products, setProducts] = useState<LiveProduct[]>(PRODUCTS);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    if (!supabaseConfigured) return;
    const rows = await fetchPublicProducts();
    if (rows && rows.length > 0) {
      setProducts(rows);
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!supabaseConfigured) return;
    void refresh();

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void refresh();
      }
    };
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refresh]);

  const value = useMemo(
    () => ({ products, loaded, refresh }),
    [products, loaded, refresh]
  );

  return (
    <LiveProductsContext.Provider value={value}>
      {children}
    </LiveProductsContext.Provider>
  );
}

export function useLiveProducts(): LiveProductsContextValue {
  return useContext(LiveProductsContext);
}
