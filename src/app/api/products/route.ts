import { NextResponse } from "next/server";
import { getAllProducts } from "@/lib/redis";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");

    let products = await getAllProducts();
    products = products.filter((p) => p.isAvailable);

    if (category && category !== "ALL") {
      products = products.filter((p) => p.category === category);
    }
    if (featured === "true") {
      products = products.filter((p) => p.isFeatured);
    }

    return NextResponse.json({ products });
  } catch {
    return NextResponse.json({ error: "Gagal mengambil produk" }, { status: 500 });
  }
}
