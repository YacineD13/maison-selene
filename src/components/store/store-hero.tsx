"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/* Helper: pass an animation delay to CSS (--d) */
const delay = (s: string) => ({ "--d": s }) as React.CSSProperties;

/* Gold dust particles (fixed values = no hydration mismatch) */
const DUST = [
  { left: "12%", top: "62%", s: 4, dur: 7, dl: 0.2, dx: 18 },
  { left: "20%", top: "34%", s: 6, dur: 8, dl: 1.4, dx: -14 },
  { left: "28%", top: "78%", s: 3, dur: 6, dl: 2.6, dx: 22 },
  { left: "36%", top: "22%", s: 5, dur: 9, dl: 0.8, dx: -20 },
  { left: "44%", top: "70%", s: 4, dur: 7, dl: 3.2, dx: 12 },
  { left: "52%", top: "40%", s: 3, dur: 8, dl: 1.9, dx: -10 },
  { left: "60%", top: "82%", s: 6, dur: 9, dl: 0.5, dx: 26 },
  { left: "68%", top: "28%", s: 4, dur: 7, dl: 2.2, dx: -22 },
  { left: "76%", top: "66%", s: 5, dur: 8, dl: 3.6, dx: 16 },
  { left: "84%", top: "48%", s: 3, dur: 6, dl: 1.1, dx: -12 },
  { left: "90%", top: "24%", s: 4, dur: 9, dl: 2.9, dx: 20 },
  { left: "8%", top: "46%", s: 3, dur: 7, dl: 4.1, dx: -16 },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonWrapRef = useRef<HTMLSpanElement>(null);

  /* Smooth multi-layer parallax (no React re-renders = very fluid) */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const layers = Array.from(
      container.querySelectorAll<HTMLElement>("[data-depth]")
    );

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;
    let running = false;

    const render = () => {
      current.x += (target.x - current.x) * 0.07;
      current.y += (target.y - current.y) * 0.07;

      layers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || "0");
        const move = `translate3d(${current.x * depth}px, ${current.y * depth}px, 0)`;

        layer.style.transform = layer.dataset.tilt
          ? `perspective(1000px) rotateX(${-current.y * 14}deg) rotateY(${current.x * 14}deg) ${move}`
          : move;
      });

      const settled =
        Math.abs(target.x - current.x) < 0.0005 &&
        Math.abs(target.y - current.y) < 0.0005;

      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(render);
    };

    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(render);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      target.x = (e.clientX - rect.left) / rect.width - 0.5;
      target.y = (e.clientY - rect.top) / rect.height - 0.5;
      start();
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      start();
    };

    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);

    return () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* Magnetic button */
  const onButtonMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const wrap = buttonWrapRef.current;
    if (!wrap) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
    wrap.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onButtonLeave = () => {
    if (buttonWrapRef.current) buttonWrapRef.current.style.transform = "";
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#faf8f3] px-5 py-12 sm:py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-[-150px] top-20 h-[350px] w-[350px] rounded-full bg-[#c5a46d]/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-[-100px] h-[300px] w-[300px] rounded-full bg-[#c5a46d]/10 blur-[100px]" />

      <div
        ref={containerRef}
        className="hero-container relative mx-auto flex max-w-7xl flex-col items-center overflow-hidden rounded-sm border border-[#e8dfd1] bg-[#f2ede4] md:min-h-[580px] md:flex-row"
      >
        {/* Opening curtain */}
        <div className="hero-curtain" aria-hidden="true">
          <span className="hero-monogram">Maison Sélène</span>
          <span className="hero-monogram-line" />
        </div>

        {/* Light beam */}
        <div className="hero-beam" aria-hidden="true" />

        {/* Decorative circles */}
        <div className="hero-orbit pointer-events-none absolute -right-24 -top-28 h-[420px] w-[420px] rounded-full border border-[#c5a46d]/25" />
        <div className="hero-orbit hero-orbit-two pointer-events-none absolute -right-12 -top-16 h-[320px] w-[320px] rounded-full border border-[#c5a46d]/20" />
        <div className="hero-glow pointer-events-none absolute right-[20%] top-[20%] h-40 w-40 rounded-full bg-[#d9bd8d]/20 blur-3xl" />

        {/* Product visual */}
        <div className="relative z-10 flex h-[340px] w-full items-center justify-center md:h-[580px] md:w-1/2">
          {/* Golden light behind product */}
          <div data-depth="-26" className="pointer-events-none absolute">
            <div className="hero-product-glow h-[250px] w-[250px] rounded-full bg-[#c5a46d]/25 blur-[65px] md:h-[350px] md:w-[350px]" />
          </div>

          {/* Expanding halos */}
          <div
            className="hero-pulse pointer-events-none h-[250px] w-[250px] md:h-[360px] md:w-[360px]"
            style={delay("0s")}
          />
          <div
            className="hero-pulse pointer-events-none h-[250px] w-[250px] md:h-[360px] md:w-[360px]"
            style={delay("2.5s")}
          />

          {/* Orbiting rings */}
          <div
            data-depth="-16"
            className="pointer-events-none absolute h-[270px] w-[270px] md:h-[390px] md:w-[390px]"
          >
            <div className="hero-ring-in h-full w-full" style={delay("0.2s")}>
              <div className="hero-ring h-full w-full" />
            </div>
          </div>

          <div
            data-depth="-8"
            className="pointer-events-none absolute h-[220px] w-[220px] md:h-[330px] md:w-[330px]"
          >
            <div className="hero-ring-in h-full w-full" style={delay("0.4s")}>
              <div className="hero-ring hero-ring-reverse h-full w-full" />
            </div>
          </div>

          {/* 3D product (tilt + parallax) */}
          <div data-depth="14" data-tilt="1" className="relative z-10">
            <div className="hero-product-enter">
              <Image
                src="/hero-a.webp"
                width={335}
                height={666}
                priority
                sizes="(max-width: 768px) 280px, 335px"
                alt="Maison Sélène luxury skincare"
                className="hero-product-image h-[290px] w-auto object-contain drop-shadow-[0_25px_30px_rgba(69,55,47,0.22)] md:h-[470px]"
              />
            </div>
          </div>

          {/* Rising gold dust */}
          <div data-depth="30" className="pointer-events-none absolute inset-0">
            {DUST.map((p, i) => (
              <span
                key={i}
                className="hero-dust"
                style={
                  {
                    left: p.left,
                    top: p.top,
                    "--s": `${p.s}px`,
                    "--dur": `${p.dur}s`,
                    "--dl": `${p.dl}s`,
                    "--dx": `${p.dx}px`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        </div>

        {/* Text content */}
        <div className="relative z-20 flex w-full flex-col items-center px-6 pb-14 text-center md:w-1/2 md:items-start md:px-12 md:pb-0 md:text-left">
          <div
            className="hero-fade mb-6 flex items-center gap-3"
            style={delay("0.3s")}
          >
            <span className="h-px w-8 bg-[#c5a46d]" />
            <p className="text-[10px] uppercase tracking-[0.45em] text-[#a68a62]">
              The Art of Skincare
            </p>
          </div>

          <h1
            aria-label="Beauty Begins With You."
            className="font-serif text-5xl font-light leading-[1.15] tracking-wide text-[#45372f] sm:text-6xl lg:text-[68px]"
          >
            <span className="hero-line" aria-hidden="true">
              <span className="hero-line-inner" style={delay("0.45s")}>
                Beauty
              </span>
            </span>
            <span className="hero-line" aria-hidden="true">
              <span className="hero-line-inner" style={delay("0.62s")}>
                Begins
              </span>
            </span>
            <span className="hero-line" aria-hidden="true">
              <span className="hero-line-inner" style={delay("0.79s")}>
                <span className="hero-gold-text italic">With You.</span>
              </span>
            </span>
          </h1>

          <div className="hero-animated-line my-7 h-px w-20 bg-[#c5a46d]" />

          <p
            className="hero-fade max-w-md text-sm leading-8 tracking-wide text-[#78695c]"
            style={delay("1.15s")}
          >
            Discover the art of timeless beauty with Maison Sélène.
            Thoughtfully crafted skincare rituals for naturally radiant skin.
          </p>

          <div className="hero-fade mt-9" style={delay("1.4s")}>
            <span ref={buttonWrapRef} className="hero-magnet">
              <a
                href="#our-collection"
                onMouseMove={onButtonMove}
                onMouseLeave={onButtonLeave}
                className="group hero-discover-button inline-flex items-center gap-5 border border-[#45372f] bg-[#45372f] px-8 py-5 text-[10px] uppercase tracking-[0.25em] text-[#faf8f3]"
              >
                Discover The Collection
                <span className="text-base transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </a>
            </span>
          </div>

          <p
            className="hero-fade mt-8 font-serif text-sm italic tracking-[0.3em] text-[#a68a62]"
            style={delay("1.65s")}
          >
            MAISON SÉLÈNE
          </p>
        </div>

        {/* Bottom decorative details */}
        <div
          className="hero-fade pointer-events-none absolute bottom-5 left-7 hidden items-center gap-3 md:flex"
          style={delay("1.9s")}
        >
          <span className="h-px w-8 bg-[#c5a46d]/60" />
          <span className="text-[8px] uppercase tracking-[0.35em] text-[#a68a62]">
            Timeless Beauty
          </span>
        </div>

        <div
          className="hero-fade pointer-events-none absolute bottom-5 right-7 hidden text-[9px] tracking-[0.3em] text-[#a68a62]/70 md:block"
          style={delay("1.9s")}
        >
          EST. MAISON SÉLÈNE
        </div>

        {/* Scroll cue */}
        <div
          className="hero-fade pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 md:block"
          style={delay("2.1s")}
        >
          <div className="hero-scroll-cue" />
        </div>
      </div>
    </section>
  );
}
