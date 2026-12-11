
"use client";

import { useAppContext } from "@/context/AppContext";
import {
  CircleCheckBig,
  ShoppingCart,
  X,
  MoonStar,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function BestSeller() {
  const { addToCart, removeFromCart } = useAppContext();
  const [click, setClick] = useState(true);

  return (
    <section
      id="client-favorites"
      className="mx-auto w-full max-w-7xl bg-[#faf8f3] px-5 py-16 sm:py-24"
    >
      <div className="mb-16 text-center">
        <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#a68a62]">
          Loved by Our Clients
        </p>

        <h2 className="font-serif text-4xl font-light tracking-wide text-[#45372f] sm:text-5xl">
          The Signature Ritual
        </h2>

        <div className="mx-auto mt-6 h-px w-16 bg-[#c5a46d]" />

        <p className="mt-5 text-sm tracking-wide text-[#78695c]">
          Discover the essentials of the Maison Sélène collection.
        </p>
      </div>

      <div className="relative flex flex-col items-center overflow-hidden border border-[#e5d9c8] bg-[#eee7dc] p-7 sm:p-10 md:min-h-[430px] md:flex-row md:gap-12 md:p-14">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#c5a46d]/30" />

        <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-[#c5a46d]/20" />

        <div className="relative z-10 flex w-full items-center justify-center md:w-1/2">
          <Image
            src="/maison-selene-serum.png"
            alt="Éternelle Radiance Serum by Maison Sélène"
            width={600}
            height={600}
            priority
            className="h-[280px] w-auto object-contain drop-shadow-2xl sm:h-[350px] md:h-[390px] transition-transform duration-700 hover:scale-105"
          />
        </div>

        <div className="relative z-10 mt-8 flex w-full flex-col items-center text-center md:mt-0 md:w-1/2 md:items-start md:text-left">

          <div className="mb-5 flex items-center gap-2 text-[#a68a62]">
            <MoonStar size={17} strokeWidth={1.3} />
            <span className="text-[9px] uppercase tracking-[0.3em]">
              Maison Sélène · Signature
            </span>
          </div>

          <h3 className="font-serif text-4xl font-light leading-tight text-[#45372f] sm:text-5xl">
            Éternelle
            <span className="mt-1 block italic text-[#a68a62]">
              Radiance Serum
            </span>
          </h3>

          <div className="my-6 h-px w-16 bg-[#c5a46d]" />

          <p className="max-w-md text-sm leading-7 text-[#78695c]">
            A luxurious facial serum designed to complement your
            daily skincare ritual and leave your skin feeling
            refreshed and radiant.
          </p>

          <p className="mt-6 font-serif text-2xl text-[#8e7048]">
            $169
          </p>

          <div className="mt-7 flex w-full max-w-sm gap-2">
            <button
              onClick={() => {
                addToCart(1);
                setClick(false);
              }}
              disabled={!click}
              className="flex w-full items-center justify-center gap-3 border border-[#45372f] bg-[#45372f] px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-[#faf8f3] transition-all duration-300 hover:border-[#a68a62] hover:bg-[#a68a62] disabled:cursor-default disabled:opacity-90"
            >
              {click ? (
                <>
                  <ShoppingCart size={17} />
                  Add to Cart
                </>
              ) : (
                <>
                  <CircleCheckBig size={17} />
                  Added to Cart
                </>
              )}
            </button>

            {!click && (
              <button
                aria-label="Remove from cart"
                onClick={() => {
                  setClick(true);
                  removeFromCart(1);
                }}
                className="border border-[#45372f] px-4 text-[#45372f] transition hover:bg-[#45372f] hover:text-white"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
