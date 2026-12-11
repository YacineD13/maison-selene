
import { MoonStar, Sparkles, Leaf, Heart } from "lucide-react";

export default function About() {
  return (
    <section
      id="about-the-brand"
      className="w-full bg-[#faf8f3] px-5 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-[#a68a62]">
            Our Philosophy
          </p>

          <h2 className="font-serif text-4xl font-light tracking-wide text-[#45372f] sm:text-5xl">
            The Story of Maison Sélène
          </h2>

          <div className="mx-auto mt-6 h-px w-16 bg-[#c5a46d]" />

          <p className="mt-5 text-sm tracking-widest text-[#78695c]">
            Beauty Inspired by the Moon
          </p>
        </div>

        <div className="relative overflow-hidden border border-[#e5d9c8] bg-[#eee7dc] px-6 py-14 sm:px-14 sm:py-20">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#c5a46d]/30" />
          <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-[#c5a46d]/20" />

          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#c5a46d] text-[#a68a62]">
              <MoonStar size={34} strokeWidth={1} />
            </div>

            <h3 className="mb-7 font-serif text-3xl font-light tracking-[0.15em] text-[#45372f] sm:text-4xl">
              MAISON SÉLÈNE
            </h3>

            <p className="text-base leading-8 text-[#65564b] sm:text-lg">
              At Maison Sélène, we believe that skincare is more than a
              routine. It is a moment of self-care, confidence and
              appreciation for your natural beauty.
            </p>

            <p className="mt-5 text-base leading-8 text-[#65564b] sm:text-lg">
              Inspired by the elegance of the moon, our brand celebrates
              timeless beauty through carefully curated skincare essentials
              and a refined approach to everyday rituals.
            </p>

            <p className="mt-7 font-serif text-xl italic text-[#a68a62]">
              A Ritual of Beauty. A Touch of Elegance.
            </p>
          </div>

          <div className="relative z-10 mt-14 grid grid-cols-1 gap-8 border-t border-[#c5a46d]/30 pt-10 sm:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <Leaf size={27} strokeWidth={1.2} className="mb-4 text-[#a68a62]" />
              <h4 className="font-serif text-xl text-[#45372f]">
                Thoughtful Beauty
              </h4>
              <p className="mt-2 max-w-[220px] text-xs leading-6 text-[#78695c]">
                A considered approach to skincare and everyday beauty rituals.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <Sparkles size={27} strokeWidth={1.2} className="mb-4 text-[#a68a62]" />
              <h4 className="font-serif text-xl text-[#45372f]">
                Timeless Elegance
              </h4>
              <p className="mt-2 max-w-[220px] text-xs leading-6 text-[#78695c]">
                Refined details and a luxurious experience in every ritual.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <Heart size={27} strokeWidth={1.2} className="mb-4 text-[#a68a62]" />
              <h4 className="font-serif text-xl text-[#45372f]">
                Self-Care First
              </h4>
              <p className="mt-2 max-w-[220px] text-xs leading-6 text-[#78695c]">
                Celebrating the beauty of taking time for yourself.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
