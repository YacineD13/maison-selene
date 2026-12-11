"use client";

import Link from "next/link";
import { CardButton } from "./store-cart-button";
import { Menu, X, MoonStar } from "lucide-react";
import { useEffect, useState } from "react";

export default function Header({ products }: { products?: boolean }) {
  const [openMenu, setOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Header shrinks after a little scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* "/#..." so the links also work from other pages */
  const links = [
    { label: "The Collection", href: "/#our-collection" },
    { label: "Best Sellers", href: "/#client-favorites" },
    { label: "Our Philosophy", href: "/#about-the-brand" },
  ];

  return (
    <>
      <header
        className={`header-enter sticky top-0 z-50 border-b border-[#e9dfd0] bg-[#faf8f3]/95 backdrop-blur-md transition-shadow duration-500 ${
          scrolled ? "shadow-[0_10px_30px_rgba(69,55,47,0.08)]" : ""
        }`}
      >
        {/* Top bar collapses on scroll */}
        <div
          className={`overflow-hidden bg-[#45372f] text-center text-[10px] uppercase tracking-[0.25em] text-[#f5e8d2] transition-all duration-500 ${
            scrolled ? "max-h-0 py-0 opacity-0" : "max-h-10 py-2 opacity-100"
          }`}
        >
          The Art of Skincare · Maison Sélène
        </div>

        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[padding] duration-500 md:px-10 ${
            scrolled ? "py-3" : "py-5"
          }`}
        >
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c5a46d] text-[#b08b50] transition-all duration-700 ease-out group-hover:rotate-[25deg] group-hover:bg-[#c5a46d] group-hover:text-white">
              <MoonStar size={25} strokeWidth={1.2} />
            </div>
            <div>
              <div className="font-serif text-xl tracking-[0.16em] text-[#45372f] md:text-2xl">
                MAISON SÉLÈNE
              </div>
              <div className="mt-1 text-[8px] tracking-[0.35em] text-[#8e7048]">
                LUXURY SKINCARE
              </div>
            </div>
          </Link>

          {!products && (
            <nav className="hidden md:block">
              <ul className="flex items-center gap-9 text-[11px] uppercase tracking-[0.16em] text-[#65564b]">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="relative py-1 transition-colors duration-300 hover:text-[#8e7048] after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#c5a46d] after:transition-transform after:duration-500 hover:after:scale-x-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="flex items-center gap-3">
            <CardButton />

            {!products && (
              <button
                aria-label={openMenu ? "Close menu" : "Open menu"}
                aria-expanded={openMenu}
                className="relative h-10 w-10 rounded-full text-[#45372f] transition-colors hover:bg-[#eee6d9] md:hidden"
                onClick={() => setOpenMenu(!openMenu)}
              >
                <Menu
                  size={23}
                  className={`absolute left-2.5 top-2.5 transition-all duration-300 ${
                    openMenu ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                  }`}
                />
                <X
                  size={23}
                  className={`absolute left-2.5 top-2.5 transition-all duration-300 ${
                    openMenu ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
                  }`}
                />
              </button>
            )}
          </div>
        </div>

        {/* Mobile menu: smooth open / close */}
        {!products && (
          <div
            className={`grid transition-[grid-template-rows] duration-500 ease-out md:hidden ${
              openMenu ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <nav className="overflow-hidden bg-[#faf8f3]">
              <ul className="flex flex-col items-center gap-6 border-t border-[#e9dfd0] px-6 py-7 text-xs uppercase tracking-[0.2em] text-[#65564b]">
                {links.map((link, i) => (
                  <li
                    key={link.href}
                    className={`transition-all duration-500 ${
                      openMenu
                        ? "translate-y-0 opacity-100"
                        : "-translate-y-3 opacity-0"
                    }`}
                    style={{ transitionDelay: openMenu ? `${150 + i * 90}ms` : "0ms" }}
                  >
                    <Link href={link.href} onClick={() => setOpenMenu(false)}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </header>

      {/* Moved OUT of the header: a blurred parent breaks "fixed".
          TODO: show it only when the owner is logged in. */}
      <Link
        href="/admin"
        className="fixed bottom-5 right-5 z-50 rounded-full border border-[#c5a46d] bg-[#45372f] px-5 py-3 text-[10px] tracking-[0.15em] text-[#fff8eb] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#665144]"
      >
        ADMIN
      </Link>
    </>
  );
}
