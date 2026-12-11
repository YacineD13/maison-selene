
import { MoonStar, Instagram, Facebook, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#45372f] px-5 pb-8 pt-16 text-[#faf8f3]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 border-b border-[#c5a46d]/30 pb-12 md:grid-cols-3">

        {/* Brand */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="mb-5 flex items-center gap-3">
            <MoonStar
              size={32}
              strokeWidth={1.1}
              className="text-[#c5a46d]"
            />
            <div>
              <h3 className="font-serif text-xl tracking-[0.18em]">
                MAISON SÉLÈNE
              </h3>
              <p className="mt-1 text-[8px] tracking-[0.35em] text-[#c5a46d]">
                LUXURY SKINCARE
              </p>
            </div>
          </div>

          <p className="max-w-xs text-sm leading-7 text-[#d4c8b9]">
            A ritual of beauty, a touch of elegance. Discover the art of
            timeless skincare with Maison Sélène.
          </p>
        </div>

        {/* Navigation */}
        <div className="text-center">
          <h4 className="mb-6 text-[10px] uppercase tracking-[0.3em] text-[#c5a46d]">
            Explore
          </h4>

          <div className="flex flex-col gap-4 text-sm text-[#e8dfd1]">
            <Link
              href="/"
              className="transition hover:text-[#c5a46d]"
            >
              Home
            </Link>

            <Link
              href="/#our-collection"
              className="transition hover:text-[#c5a46d]"
            >
              Our Collection
            </Link>

            <Link
              href="/#client-favorites"
              className="transition hover:text-[#c5a46d]"
            >
              Best Sellers
            </Link>

            <Link
              href="/#about-the-brand"
              className="transition hover:text-[#c5a46d]"
            >
              Our Philosophy
            </Link>
          </div>
        </div>

        {/* Newsletter */}
        <div className="text-center md:text-left">
          <h4 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[#c5a46d]">
            The Sélène Letter
          </h4>

          <p className="mb-6 text-sm leading-7 text-[#d4c8b9]">
            Join our world of beauty and discover our latest collections
            and skincare inspiration.
          </p>

          <div className="flex border-b border-[#c5a46d]/60 pb-2">
            <input
              type="email"
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#b8aa99]"
            />

            <button
              type="button"
              className="text-[10px] uppercase tracking-[0.2em] text-[#c5a46d] transition hover:text-white"
            >
              Join
            </button>
          </div>

          <div className="mt-6 flex justify-center gap-5 md:justify-start">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram
                size={19}
                className="text-[#d4c8b9] transition hover:text-[#c5a46d]"
              />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <Facebook
                size={19}
                className="text-[#d4c8b9] transition hover:text-[#c5a46d]"
              />
            </a>

            <a
              href="mailto:contact@maisonselene.com"
              aria-label="Email"
            >
              <Mail
                size={19}
                className="text-[#d4c8b9] transition hover:text-[#c5a46d]"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row">
        <p className="text-[10px] tracking-wider text-[#b8aa99]">
          © {new Date().getFullYear()} MAISON SÉLÈNE. All rights reserved.
        </p>

        <p className="font-serif text-sm italic tracking-widest text-[#c5a46d]">
          Beauty Begins With You.
        </p>
      </div>
    </footer>
  );
}
