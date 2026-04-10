import { NextRequest, NextResponse } from "next/server";

const products: Record<number, { name: string; price: number; currentBid: number }> = {
  1: { name: "Quantum Sphere", price: 1200, currentBid: 1450 },
  2: { name: "Neon Cruiser Bike", price: 3500, currentBid: 4200 },
  3: { name: "AI Art Canvas", price: 850, currentBid: 920 },
  4: { name: "Holographic Watch", price: 2200, currentBid: 2750 },
  5: { name: "Neural Headset Pro", price: 5000, currentBid: 6100 },
  6: { name: "Dragon Scale Armor", price: 780, currentBid: 850 },
};

export async function POST(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id);
  const product = products[id];

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const orderId = `ORD-${Date.now()}-${crypto.randomUUID().replace(/-/g, "").slice(0, 9).toUpperCase()}`;

  return NextResponse.json({
    success: true,
    message: `Successfully purchased ${product.name}!`,
    orderId,
    product: { id, ...product },
    total: product.currentBid,
    estimatedDelivery: "3-5 business days",
  });
}
