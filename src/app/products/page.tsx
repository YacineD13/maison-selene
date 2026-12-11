
import Header from "@/components/store/store-header";
import Hero from "@/components/store/store-hero";
import BestSeller from "@/components/store/store-best-seller";
import Products from "@/components/store/store-products";
import ReviewSection from "@/components/store/store-reviews";
import About from "@/components/store/store-about";
import Footer from "@/components/store/store-footer";
import HomeAnimations from "@/components/store/home-animations";

export default function Home() {
  return (
    <main className="homepage min-h-screen overflow-hidden bg-[#faf8f3]">
      <HomeAnimations />

      {/* Header */}
      <div className="home-reveal">
        <Header products />
      </div>

      {/* Cinematic Hero */}
      <div className="home-zoom">
        <Hero />
      </div>

      {/* Best Seller */}
      <div className="home-reveal-right">
        <BestSeller />
      </div>

      {/* Collection */}
      <div className="home-reveal">
        <Products />
      </div>

      {/* Customer Reviews */}
      <div className="home-reveal-left">
        <ReviewSection />
      </div>

      {/* Brand Story */}
      <div className="home-reveal">
        <About />
      </div>

      {/* Footer */}
      <div className="home-reveal">
        <Footer />
      </div>
    </main>
  );
}
