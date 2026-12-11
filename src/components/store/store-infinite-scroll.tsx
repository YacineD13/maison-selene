import Image from "next/image";

const OILS = [
  { name: "Olive", image: "/olive.jpg", alt: "Olive tree" },
  { name: "Argan", image: "/argan.jpg", alt: "Argan tree" },
  { name: "Avocado", image: "/avocado.jpg", alt: "Avocado tree" },
  { name: "Coconut", image: "/coconut.jpg", alt: "Coconut tree" },
  { name: "Rosehip", image: "/rosehip.jpg", alt: "Rosehip tree" },
  { name: "Almond", image: "/almond.jpg", alt: "Almond tree" },
];

function OilCard({ oil }: { oil: (typeof OILS)[number] }) {
  return (
    <div className="group relative mr-6 h-52 w-72 shrink-0 overflow-hidden border border-[#e5d9c8] sm:h-60 sm:w-80">
      <Image
        src={oil.image}
        alt={oil.alt}
        width={640}
        height={480}
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />

      {/* Soft brand overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#45372f]/70 via-[#45372f]/10 to-transparent transition-opacity duration-500 group-hover:from-[#45372f]/55" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-5 text-center">
        <span className="mb-2 h-px w-8 bg-[#c5a46d] transition-all duration-500 group-hover:w-16" />
        <h3 className="font-serif text-3xl font-light tracking-[0.12em] text-[#faf8f3]">
          {oil.name}
        </h3>
      </div>
    </div>
  );
}

export default function InfiniteScroll() {
  return (
    <section className="w-full bg-[#faf8f3] px-0 py-16 sm:py-24">
      <div className="mb-12 px-5 text-center sm:mb-16">
        <p className="home-reveal mb-4 text-[11px] uppercase tracking-[0.4em] text-[#8e7048]">
          From Nature
        </p>

        <h2
          className="home-reveal mb-4 font-serif text-4xl font-light tracking-wide text-[#45372f] sm:text-5xl"
          style={{ "--d": "0.1s" } as React.CSSProperties}
        >
          Pure &amp; Precious Oils
        </h2>

        <div
          className="home-line mx-auto mb-5 h-px w-16 bg-[#c5a46d]"
          style={{ "--d": "0.25s" } as React.CSSProperties}
        />

        <p
          className="home-reveal mx-auto max-w-xl text-sm leading-7 tracking-wide text-[#78695c] sm:text-base"
          style={{ "--d": "0.35s" } as React.CSSProperties}
        >
          Ethically sourced rare oils, carefully selected for their
          extraordinary benefits.
        </p>
      </div>

      <div
        className="home-reveal oil-marquee border-y border-[#e5d9c8] bg-[#eee7dc] py-8"
        style={{ "--d": "0.4s" } as React.CSSProperties}
      >
        <div className="oil-marquee-track">
          {OILS.map((oil) => (
            <OilCard key={`a-${oil.name}`} oil={oil} />
          ))}
          {/* Copy for the seamless loop (hidden from screen readers) */}
          <div className="flex" aria-hidden="true">
            {OILS.map((oil) => (
              <OilCard key={`b-${oil.name}`} oil={oil} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
