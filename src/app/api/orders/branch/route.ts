import { NextRequest, NextResponse } from "next/server";
import { getAllOrders, getBranches } from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const branchId = searchParams.get("branchId");

    if (!branchId) {
      return NextResponse.json({ error: "branchId is required" }, { status: 400 });
    }

    const regularOrders = await getAllOrders();
    const branchRegularOrders = regularOrders.filter(o => o.branch === branchId);

    const unifiedOrders = branchRegularOrders.map(o => ({
      ...o,
      isCustomCake: false,
    })).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json(unifiedOrders);
  } catch (error) {
    console.error("[GET BRANCH ORDERS ERROR]", error);
    return NextResponse.json({ error: "Gagal memuat pesanan" }, { status: 500 });
  }
}
