import Navbar from "@/components/Navbar";
import MarketplaceView from "@/components/MarketplaceView";
import Footer from "@/components/Footer";

export default function MarketplacePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#07070f] via-[#0f0f1a] to-[#07070f]">
      <Navbar />
      <div className="pt-24">
        <MarketplaceView />
      </div>
      <Footer />
    </main>
  );
}
