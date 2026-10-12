import { NextRequest, NextResponse } from "next/server";
import { getBranches, saveBranch } from "@/lib/redis";
import type { BranchConfig } from "@/lib/branches";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const branches = await getBranches();
    return NextResponse.json(branches);
  } catch (error) {
    console.error("[GET BRANCHES ERROR]", error);
    return NextResponse.json({ error: "Gagal memuat cabang" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name) {
      return NextResponse.json({ error: "Nama cabang wajib diisi" }, { status: 400 });
    }

    const id = body.id || `branch_${Date.now()}`;
    const newBranch: BranchConfig = {
      id,
      slug: body.slug || undefined,
      name: body.name,
      color: body.color || "#C8A36E",
      address: body.address || "",
      city: body.city || "Makassar",
      phone: body.phone || "628553215888",
      managerName: body.managerName || "",
      managerPhone: body.managerPhone || "",
      employeeCount: body.employeeCount ? Number(body.employeeCount) : 0,
      loginId: body.loginId || id,
      password: body.password || "cabang123",
      imageUrl: body.imageUrl || "",
      googleMapsUrl: body.googleMapsUrl || "",
      openingHours: body.openingHours || "08:00 - 22:00 WITA",
      facilities: Array.isArray(body.facilities) ? body.facilities : [],
      status: body.status || "ACTIVE",
      description: body.description || "",
      specialHighlight: body.specialHighlight || undefined,
      galleryImages: Array.isArray(body.galleryImages) ? body.galleryImages : [],
      mapsEmbedUrl: body.mapsEmbedUrl || "",
    };

    const saved = await saveBranch(newBranch);
    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("[POST BRANCH ERROR]", error);
    return NextResponse.json({ error: "Gagal menambahkan cabang" }, { status: 500 });
  }
}
