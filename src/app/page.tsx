import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import TrustStrip from "@/components/TrustStrip";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-ebay-bg">
      <Navbar />
      <HeroSection />
      <CategoryGrid />
      <FeaturedProducts />
      <TrustStrip />
      <Footer />
    </main>
  );
}
