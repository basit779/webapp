import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#07070f] via-[#0f0f1a] to-[#07070f]">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturedProducts />
      <Footer />
    </main>
  );
}
