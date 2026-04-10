import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/products";

export async function POST(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = parseInt(params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const orderId = `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const price = product.isBuyNow ? product.price : product.currentBid || product.price;

  return NextResponse.json({
    success: true,
    message: `Successfully purchased ${product.name}!`,
    orderId,
    product: { id, name: product.name, price },
    total: price,
    estimatedDelivery: "3-5 business days",
  });
}
