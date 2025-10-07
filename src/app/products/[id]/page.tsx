"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { findProduct } from "../../../data/products";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const id = Number(params.id);
  const prod = findProduct(id);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const cartRaw = localStorage.getItem("acme_cart_count");
    if (cartRaw) setAdded(false);
  }, []);

  if (!prod) return <div className="p-8">Product not found.</div>;

  function addToCart() {
    const raw = localStorage.getItem("acme_cart_count");
    const count = raw ? Number(raw) : 0;
    localStorage.setItem("acme_cart_count", String(count + 1));
    // dispatch a custom event so products page can listen
    window.dispatchEvent(new CustomEvent("acme_cart_updated", { detail: { count: count + 1 } }));
    setAdded(true);
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <button onClick={() => router.back()} className="mb-4 rounded border px-3 py-1">Back</button>
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-semibold mb-2">{prod.title}</h1>
        <div className="text-sm text-muted-foreground mb-4">{prod.price}</div>
        <p className="mb-4">{prod.description}</p>
        <button onClick={addToCart} className="rounded bg-foreground text-background px-4 py-2">{added ? "Added" : "Add to cart"}</button>
      </div>
    </div>
  );
}
