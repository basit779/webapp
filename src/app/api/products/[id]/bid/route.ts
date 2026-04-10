import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/products";

// In-memory bid store (resets on server restart - acceptable for demo)
const bids: Record<number, number> = {};
products.forEach((p) => { bids[p.id] = p.currentBid || p.price; });

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id);
  const body = await request.json();
  const { bidAmount } = body;

  if (!bidAmount || isNaN(bidAmount)) {
    return NextResponse.json({ error: "Invalid bid amount" }, { status: 400 });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const currentBid = bids[id] ?? product.currentBid;

  if (bidAmount <= currentBid) {
    return NextResponse.json(
      { error: `Bid must be higher than current bid of $${currentBid.toLocaleString()}` },
      { status: 400 }
    );
  }

  bids[id] = bidAmount;

  return NextResponse.json({
    success: true,
    message: `Bid of $${bidAmount.toLocaleString()} placed successfully! You're the highest bidder.`,
    productId: id,
    newBid: bidAmount,
    previousBid: currentBid,
  });
}
