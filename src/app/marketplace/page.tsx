import Navbar from "@/components/Navbar";
import MarketplaceView from "@/components/MarketplaceView";
import Footer from "@/components/Footer";

export default function MarketplacePage() {
  return (
    <main className="min-h-screen bg-ebay-bg">
      <Navbar />
      <div className="pt-4">
        <MarketplaceView />
      </div>
      <Footer />
    </main>
  );
}
