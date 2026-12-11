
"use client";

import { notFound, useParams } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import { products } from "@/lib/app-data";
import { Button } from "@/components/ui/button";
import {
  Minus,
  Plus,
  Star,
  Truck,
  HeartHandshake,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ProductsCard from "@/components/store/product-card-store";

export default function ProductPage() {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, updateItemQuantity } = useAppContext();

  const { productName } = useParams();
  const product = products.find((p) => p.route === productName);

  if (!product) return notFound();

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  return (
    <main className="bg-[#faf8f3] text-[#42372f] min-h-screen">

      {/* Product details */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-10 md:py-16">

        {/* Breadcrumb */}
        <nav className="text-xs tracking-widest uppercase text-[#9b8875] mb-10">
          <Link href="/" className="hover:text-[#b18b55]">Home</Link>
          <span className="mx-3">/</span>
          <Link href="/products" className="hover:text-[#b18b55]">Collection</Link>
          <span className="mx-3">/</span>
          <span className="text-[#42372f]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-start">

          {/* Product image */}
          <div className="bg-[#f0ece4] rounded-sm p-5 md:p-10">
            <div className="relative w-full aspect-[4/5] max-h-[650px]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Product information */}
          <div className="flex flex-col py-3 md:py-8">

            <p className="text-xs tracking-[0.3em] uppercase text-[#aa895d] mb-5">
              Maison Sélène · Skincare
            </p>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-[#42372f]">
              {product.name}
            </h1>

            {product.category && (
              <p className="mt-3 text-sm tracking-widest uppercase text-[#9b8875]">
                {product.category}
              </p>
            )}

            <div className="flex items-center gap-2 mt-6">
              <Star className="w-4 h-4 fill-[#b18b55] text-[#b18b55]" />
              <span className="text-sm">{product.rating}</span>
              <span className="text-xs text-[#9b8875]">
                Customer rating
              </span>
            </div>

            <div className="border-t border-[#e5ded3] my-7" />

            <p className="text-2xl font-serif text-[#9a784c]">
              ${product.price}
            </p>

            <p className="mt-6 leading-8 text-[#76695e] text-[15px]">
              {product.description}
            </p>

            {/* Product tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {product.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 border border-[#dfd4c5] text-xs tracking-wide text-[#76695e]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="border-t border-[#e5ded3] my-8" />

            {/* Quantity and cart */}
            <div className="flex flex-col sm:flex-row gap-4">

              <div className="flex items-center justify-between border border-[#d9cbbb] px-4 py-3 sm:w-36">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  <Minus className="w-4 h-4" />
                </button>

                <span className="text-sm font-medium">{quantity}</span>

                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((prev) => prev + 1)}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button
                onClick={() => {
                  addToCart(product.id);
                  updateItemQuantity(product.id, quantity);
                }}
                className="flex-1 h-auto py-5 rounded-none bg-[#42372f] hover:bg-[#9a784c] text-white tracking-[0.15em] uppercase text-xs transition-colors"
              >
                <ShoppingBag className="w-4 h-4 mr-3" />
                Add to Cart
              </Button>
            </div>

            <p className="text-xs text-[#9b8875] mt-4">
              Product availability: {product.stock} items
            </p>

            <div className="border-t border-[#e5ded3] mt-8 pt-7 space-y-5">

              <div className="flex items-center gap-4">
                <Truck className="w-5 h-5 text-[#a88960]" />
                <span className="text-sm">Delivery information</span>
              </div>

              <div className="flex items-center gap-4">
                <HeartHandshake className="w-5 h-5 text-[#a88960]" />
                <span className="text-sm">Customer care and assistance</span>
              </div>

              <div className="flex items-center gap-4">
                <ShieldCheck className="w-5 h-5 text-[#a88960]" />
                <span className="text-sm">Secure shopping experience</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      <section className="bg-[#f1ede5] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-10">

          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.3em] uppercase text-[#a88960] mb-4">
              Discover more
            </p>

            <h2 className="font-serif text-4xl md:text-5xl text-[#42372f]">
              You May Also Love
            </h2>

            <p className="text-sm text-[#8d7d6e] mt-4">
              Explore more from the Maison Sélène collection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedProducts.map((item) => (
              <Link
                key={item.route}
                href={`/products/${item.route}`}
                className="block"
              >
                <ProductsCard
                  image={item.image}
                  price={item.price}
                  category={item.category}
                  name={item.name}
                />
              </Link>
            ))}
          </div>

        </div>
      </section>
    </main>
  );
}
