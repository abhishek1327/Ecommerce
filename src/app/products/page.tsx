"use client";

import { useMemo, useState, useEffect } from "react";
import ProductCard from "../../components/ProductCard";
import { products as allProducts } from "../../data/products";

export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem("acme_cart_count");
    setCartCount(raw ? Number(raw) : 0);

    function onUpdate(e: any) {
      setCartCount(e.detail?.count ?? (Number(localStorage.getItem("acme_cart_count") || 0)));
    }

    window.addEventListener("acme_cart_updated", onUpdate as EventListener);
    return () => window.removeEventListener("acme_cart_updated", onUpdate as EventListener);
  }, []);

  const products = allProducts;

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (query && !p.title.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [products, category, query]);

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Acme Store</h1>
          <nav className="mt-2 flex gap-3 text-sm">
            <button onClick={() => setCategory("All")} className={`px-2 py-1 rounded ${category === "All" ? "bg-foreground text-background" : ""}`}>
              All
            </button>
            <button onClick={() => setCategory("Shirts")} className={`px-2 py-1 rounded ${category === "Shirts" ? "bg-foreground text-background" : ""}`}>
              Shirts
            </button>
            <button onClick={() => setCategory("Stickers")} className={`px-2 py-1 rounded ${category === "Stickers" ? "bg-foreground text-background" : ""}`}>
              Stickers
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className="border rounded px-3 py-1" />
          <div className="relative">
            <button className="rounded border px-3 py-1">Cart</button>
            {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">{cartCount}</span>}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} id={p.id} title={p.title} price={p.price} image={p.image ?? undefined} category={p.category} onAdd={() => setCartCount((c) => c + 1)} />
        ))}
      </div>
    </div>
  );
}
