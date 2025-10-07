export type Product = {
  id: number;
  title: string;
  price: string;
  image?: string | null;
  category: string;
  description?: string;
};

export const products: Product[] = [
  { id: 1, title: "Classic T-Shirt", price: "$19.99", image: "/products/tshirt1.svg", category: "Shirts", description: "A comfortable classic t-shirt made from 100% cotton." },
  { id: 2, title: "Graphic Tee", price: "$24.99", image: "/products/tshirt2.svg", category: "Shirts", description: "A stylish graphic tee with printed artwork." },
  { id: 3, title: "Regular Pants", price: "$39.99", image: "/products/pants1.svg", category: "Pants", description: "Everyday regular-fit pants with a comfortable waist." },
  { id: 4, title: "Chino Pants", price: "$44.99", image: "/products/pants2.svg", category: "Pants", description: "Smart chinos suitable for casual and semi-formal wear." },
  { id: 5, title: "Sticker Pack", price: "$4.99", image: "/products/tshirt1.svg", category: "Stickers", description: "Fun sticker pack to decorate your belongings." },
];

export function findProduct(id: number) {
  return products.find((p) => p.id === id) || null;
}
