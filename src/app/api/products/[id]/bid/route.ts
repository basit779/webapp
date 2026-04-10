import { NextRequest, NextResponse } from "next/server";

// In-memory store (resets on server restart)
const bids: Record<number, number> = {
  1: 1450,
  2: 4200,
  3: 920,
  4: 2750,
  5: 6100,
  6: 850,
};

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

  const currentBid = bids[id];
  if (currentBid === undefined) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  if (bidAmount <= currentBid) {
    return NextResponse.json(
      { error: `Bid must be higher than current bid of $${currentBid}` },
      { status: 400 }
    );
  }

  bids[id] = bidAmount;

  return NextResponse.json({
    success: true,
    message: `Bid of $${bidAmount} placed successfully!`,
    productId: id,
    newBid: bidAmount,
    previousBid: currentBid,
  });
}
