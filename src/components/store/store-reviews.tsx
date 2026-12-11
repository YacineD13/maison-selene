"use client";

import { useEffect, useState } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Heart,
  BadgeCheck,
} from "lucide-react";
import Image from "next/image";

const REVIEWS = [
  {
    id: 1,
    name: "Yacine D.",
    title: "Maison Sélène Customer",
    image: "/adam.jpg",
    rating: 5,
    review:
      "Maison Sélène offers a beautiful experience. I really appreciate the elegant presentation, attention to detail, and the quality of the shopping experience.",
    product: "Éternelle Radiance Serum",
  },
  {
    id: 2,
    name: "Ranin Loubna",
    title: "Beauty Expert",
    image: "/aicha.jpg",
    rating: 5,
    review:
      "I appreciate the elegant identity of Maison Sélène. The attention to presentation and the refined aesthetic make the collection stand out.",
    product: "Maison Sélène Collection",
  },
  {
    id: 3,
    name: "Sahar Martinez",
    title: "Skincare Enthusiast",
    image: "/sahar.jpg",
    rating: 5,
    review:
      "Maison Sélène stands out with its elegant presentation and attention to detail. A beautiful addition to a skincare collection.",
    product: "Nuit Précieuse Night Cream",
  },
];

const HIGHLIGHTS = [
  { Icon: Star, title: "5.0", label: "Featured Rating" },
  { Icon: BadgeCheck, title: "Personal", label: "Customer Experience" },
  { Icon: Heart, title: "Care", label: "Made with Elegance" },
];

const d = (s: string) => ({ "--d": s }) as React.CSSProperties;

const ReviewSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [paused, setPaused] = useState(false);

  const goTo = (index: number, dir: "next" | "prev") => {
    setDirection(dir);
    setActiveIndex((index + REVIEWS.length) % REVIEWS.length);
  };

  const nextReview = () => goTo(activeIndex + 1, "next");
  const prevReview = () => goTo(activeIndex - 1, "prev");

  /* Auto-rotate every 7s, pauses on hover, restarts after any change */
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setDirection("next");
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 7000);
    return () => clearTimeout(timer);
  }, [activeIndex, paused]);

  const active = REVIEWS[activeIndex];

  return (
    <section
      id="why-maison-selene"
      className="bg-[#faf8f3] py-16 text-[#45372f] sm:py-24"
    >
      <div className="mx-auto max-w-screen-lg px-5">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="home-reveal mb-4 text-[11px] uppercase tracking-[0.35em] text-[#8e7048]">
            The Maison Sélène Experience
          </p>

          <h2
            className="home-reveal mb-4 font-serif text-4xl font-light sm:text-5xl"
            style={d("0.1s")}
          >
            A Touch of Elegance
          </h2>

          <div
            className="home-line mx-auto mb-5 h-px w-16 bg-[#c5a46d]"
            style={d("0.25s")}
          />

          <p
            className="home-reveal text-sm text-[#78695c] sm:text-base"
            style={d("0.3s")}
          >
            Discover the world of Maison Sélène.
          </p>
        </div>

        {/* Highlights */}
        <div className="mb-20 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {HIGHLIGHTS.map(({ Icon, title, label }, i) => (
            <div
              key={title}
              className="home-zoom group border border-[#e5d9c8] px-4 py-7 text-center transition-all duration-500 hover:-translate-y-1 hover:border-[#c5a46d] hover:shadow-[0_14px_30px_rgba(69,55,47,0.08)]"
              style={d(`${i * 0.15}s`)}
            >
              <Icon className="mx-auto mb-3 h-7 w-7 text-[#8e7048] transition-transform duration-700 group-hover:rotate-[360deg]" />
              <h3 className="font-serif text-3xl">{title}</h3>
              <p className="mt-2 text-xs uppercase tracking-widest text-[#78695c]">
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Reviews heading */}
        <div className="mb-10 text-center">
          <p className="home-reveal mb-3 text-[11px] uppercase tracking-[0.3em] text-[#8e7048]">
            Words &amp; Impressions
          </p>

          <h2
            className="home-reveal font-serif text-3xl sm:text-4xl"
            style={d("0.1s")}
          >
            What People Say
          </h2>
        </div>

        {/* Review card */}
        <div
          className="home-reveal relative mx-auto max-w-4xl"
          style={d("0.15s")}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden border border-[#e5d9c8] bg-[#f1ede5] p-7 text-center sm:p-12">
            {/* key = the content re-animates on every change */}
            <div
              key={active.id}
              className={
                direction === "next" ? "review-in-next" : "review-in-prev"
              }
            >
              <Quote className="mx-auto mb-7 h-10 w-10 text-[#c2a77f]" />

              <div className="mb-7 flex justify-center gap-1">
                {[...Array(active.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-[#b18b55] text-[#b18b55]"
                  />
                ))}
              </div>

              <p className="font-serif text-xl italic leading-relaxed text-[#57483c] sm:text-2xl">
                &ldquo;{active.review}&rdquo;
              </p>

              <div className="mt-7 inline-block border border-[#d9cbbb] px-5 py-2 text-xs uppercase tracking-widest text-[#8e7048]">
                {active.product}
              </div>

              <div className="mt-9 flex items-center justify-center gap-4">
                <Image
                  width={80}
                  height={80}
                  src={active.image}
                  alt={active.name}
                  className="h-16 w-16 rounded-full border-2 border-[#d9cbbb] object-cover"
                />

                <div className="text-left">
                  <p className="font-serif text-lg">{active.name}</p>
                  <p className="mt-1 text-xs tracking-wide text-[#78695c]">
                    {active.title}
                  </p>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="mt-9 flex justify-center gap-2">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.id}
                  aria-label={`Show review ${i + 1}`}
                  onClick={() => goTo(i, i > activeIndex ? "next" : "prev")}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === activeIndex
                      ? "w-8 bg-[#c5a46d]"
                      : "w-1.5 bg-[#d9cbbb] hover:bg-[#c5a46d]/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevReview}
            aria-label="Previous review"
            className="absolute left-0 top-1/2 flex h-10 w-10 -translate-x-3 -translate-y-1/2 items-center justify-center rounded-full border border-[#d9cbbb] bg-[#faf8f3] transition-all duration-300 hover:-translate-x-4 hover:border-[#c5a46d] hover:bg-[#e9e0d3] sm:h-12 sm:w-12 sm:-translate-x-6 sm:hover:-translate-x-7"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            onClick={nextReview}
            aria-label="Next review"
            className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 translate-x-3 items-center justify-center rounded-full border border-[#d9cbbb] bg-[#faf8f3] transition-all duration-300 hover:translate-x-4 hover:border-[#c5a46d] hover:bg-[#e9e0d3] sm:h-12 sm:w-12 sm:translate-x-6 sm:hover:translate-x-7"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
