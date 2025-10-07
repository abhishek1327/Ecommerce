"use client";

export default function ProductCard({ id, title, price, image, onAdd, category }: { id?: number; title: string; price: string; image?: string; onAdd?: () => void; category?: string }) {
  return (
    <div className="border rounded p-4 flex flex-col items-center gap-3">
      <a href={`/products/${id}`} className="w-40 h-40 bg-gray-100 flex items-center justify-center rounded block">
        {image ? <img src={image} alt={title} className="max-w-full max-h-full" /> : <div className="text-sm text-gray-500">Image</div>}
      </a>
      <div className="text-center">
        <a href={`/products/${id}`} className="block"><h3 className="font-medium">{title}</h3></a>
        <div className="text-sm text-muted-foreground">{price}</div>
        {category && <div className="text-xs text-gray-500 mt-1">{category}</div>}
      </div>
      <button onClick={onAdd} className="mt-2 rounded bg-foreground text-background px-3 py-1">Add to cart</button>
    </div>
  );
}
