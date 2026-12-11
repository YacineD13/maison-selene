
"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Minus,
  Plus,
  ShoppingBag,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { products } from "@/lib/app-data";
import Image from "next/image";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";

export function CardButton() {
  const { cart, removeFromCart, updateItemQuantity } = useAppContext();

  const subtotal = cart.reduce((total, item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? total + product.price * item.items : total;
  }, 0);

  const totalItems = cart.reduce((total, item) => total + item.items, 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          aria-label="Open shopping bag"
          className="relative p-2 text-[#42372f] hover:text-[#a88960] transition-colors"
        >
          <ShoppingBag strokeWidth={1.4} className="w-5 h-5" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#a88960] text-white text-[10px] flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </SheetTrigger>

      <SheetContent className="flex flex-col w-full sm:max-w-md bg-[#faf8f3] text-[#42372f] border-l border-[#e5ded3] p-6">

        <SheetHeader className="border-b border-[#e5ded3] pb-5">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#a88960] mb-2">
            Maison Sélène
          </p>
          <SheetTitle className="text-left font-serif text-3xl font-normal text-[#42372f]">
            Your Shopping Bag
          </SheetTitle>
          <p className="text-xs text-[#958575]">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your bag
          </p>
        </SheetHeader>

        {cart.length > 0 ? (
          <>
            <div className="flex-1 overflow-y-auto py-5 space-y-5">
              {cart.map((item) => {
                const product = products.find(
                  (p) => p.id === item.productId
                );

                if (!product) return null;

                return (
                  <div
                    key={product.id}
                    className="flex gap-4 border-b border-[#e5ded3] pb-5"
                  >
                    <div className="relative w-24 h-28 shrink-0 bg-[#f0ece4]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="96px"
                        className="object-contain p-2"
                      />
                    </div>

                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <div>
                          <p className="text-[10px] tracking-[0.2em] uppercase text-[#a88960]">
                            {product.category}
                          </p>
                          <h3 className="font-serif text-lg mt-1">
                            {product.name}
                          </h3>
                        </div>

                        <button
                          aria-label={`Remove ${product.name}`}
                          onClick={() => removeFromCart(product.id)}
                          className="text-[#a39383] hover:text-[#8b594e] transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-sm text-[#9a784c] mt-2">
                        ${product.price.toFixed(2)}
                      </p>

                      <div className="mt-auto flex justify-between items-center pt-3">
                        <div className="flex items-center border border-[#ded3c5]">
                          <button
                            aria-label="Decrease quantity"
                            className="p-2 disabled:opacity-30"
                            onClick={() =>
                              updateItemQuantity(product.id, item.items - 1)
                            }
                            disabled={item.items <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>

                          <span className="text-xs min-w-6 text-center">
                            {item.items}
                          </span>

                          <button
                            aria-label="Increase quantity"
                            className="p-2"
                            onClick={() =>
                              updateItemQuantity(product.id, item.items + 1)
                            }
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="text-sm font-medium">
                          ${(product.price * item.items).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto border-t border-[#ded3c5] pt-5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#76695e]">Subtotal</span>
                <span className="font-serif text-xl">
                  ${subtotal.toFixed(2)} USD
                </span>
              </div>

              <p className="text-[11px] text-[#958575]">
                Shipping and taxes are calculated at checkout.
              </p>

              <Button
                type="button"
                disabled
                className="w-full h-12 rounded-none bg-[#42372f] text-white tracking-[0.15em] uppercase text-xs opacity-70"
              >
                Checkout — Coming Soon
                <ArrowRight className="w-4 h-4 ml-3" />
              </Button>

              <p className="text-center text-[10px] text-[#958575]">
                Demo store · Online payment is not enabled
              </p>
            </div>
          </>
        ) : (
          <div className="flex flex-col flex-1 justify-center items-center text-center gap-5">
            <div className="w-20 h-20 rounded-full bg-[#f0ece4] flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-[#a88960]" strokeWidth={1} />
            </div>

            <Sparkles className="w-5 h-5 text-[#a88960]" />

            <h3 className="font-serif text-2xl">
              Your bag is waiting
            </h3>

            <p className="text-sm text-[#958575] max-w-60">
              Discover the Maison Sélène collection and find your favorites.
            </p>

            <SheetClose asChild>
              <Link href="/products">
                <Button className="rounded-none px-8 py-5 bg-[#42372f] hover:bg-[#9a784c] text-white tracking-widest uppercase text-xs">
                  Explore Collection
                </Button>
              </Link>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
