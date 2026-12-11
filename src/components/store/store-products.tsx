import { products } from "@/lib/app-data";
import ProductsCard from "@/components/store/product-card-store";
import Link from "next/link";

export default function Products() {
  return (
    <section
      id="our-collection"
      className="mx-auto w-full max-w-7xl bg-[#faf8f3] px-5 py-16 sm:py-24"
    >
      {/* Collection Heading */}
      <div className="mb-12 text-center sm:mb-16">
        <p className="home-reveal mb-4 text-[11px] uppercase tracking-[0.4em] text-[#8e7048]">
          Curated Beauty Rituals
        </p>

        <h2
          className="home-reveal mb-4 font-serif text-4xl font-light tracking-wide text-[#45372f] sm:text-5xl"
          style={{ "--d": "0.1s" } as React.CSSProperties}
        >
          The Collection
        </h2>

        <div
          className="home-line mx-auto mb-5 h-px w-16 bg-[#c5a46d]"
          style={{ "--d": "0.25s" } as React.CSSProperties}
        />

        <p
          className="home-reveal mx-auto max-w-xl text-sm leading-7 tracking-wide text-[#78695c] sm:text-base"
          style={{ "--d": "0.35s" } as React.CSSProperties}
        >
          Discover our carefully selected skincare essentials,
          created to celebrate the beauty of your skin.
        </p>
      </div>

      {/* Products Grid: cards appear one after the other */}
      <div className="grid grid-cols-1 justify-items-center gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <Link
            key={product.route}
            href={`/products/${product.route}`}
            style={{ "--d": `${(index % 3) * 0.14}s` } as React.CSSProperties}
            className="group home-reveal w-full max-w-[360px] outline-none focus-visible:ring-1 focus-visible:ring-[#c5a46d] focus-visible:ring-offset-4"
          >
            {/* Hover effects live inside ProductsCard only */}
            <ProductsCard
              image={product.image}
              price={product.price}
              category={product.category}
              name={product.name}
            />

            <div className="mt-4 flex justify-end px-1">
              <span className="relative text-[11px] uppercase tracking-[0.18em] text-[#78695c] transition-colors duration-300 group-hover:text-[#8e7048]">
                Discover
                <span className="ml-2 inline-block transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#c5a46d] transition-transform duration-500 group-hover:scale-x-100" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
