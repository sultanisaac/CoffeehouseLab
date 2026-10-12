import { NextRequest, NextResponse } from "next/server";
import { getBranch, saveBranch, deleteBranch } from "@/lib/redis";
import type { BranchConfig } from "@/lib/branches";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const existing = await getBranch(id);
    if (!existing) {
      return NextResponse.json({ error: "Cabang tidak ditemukan" }, { status: 404 });
    }

    const body = await req.json();
    
    const updatedBranch: BranchConfig = {
      ...existing,
      slug: body.slug !== undefined ? body.slug : existing.slug,
      name: body.name ?? existing.name,
      address: body.address !== undefined ? body.address : existing.address,
      city: body.city !== undefined ? body.city : existing.city,
      phone: body.phone !== undefined ? body.phone : existing.phone,
      managerName: body.managerName !== undefined ? body.managerName : existing.managerName,
      managerPhone: body.managerPhone !== undefined ? body.managerPhone : existing.managerPhone,
      employeeCount: body.employeeCount !== undefined ? Number(body.employeeCount) : existing.employeeCount,
      color: body.color ?? existing.color,
      loginId: body.loginId ?? existing.loginId,
      password: body.password ?? existing.password,
      imageUrl: body.imageUrl !== undefined ? body.imageUrl : existing.imageUrl,
      googleMapsUrl: body.googleMapsUrl !== undefined ? body.googleMapsUrl : existing.googleMapsUrl,
      openingHours: body.openingHours !== undefined ? body.openingHours : existing.openingHours,
      facilities: body.facilities !== undefined ? body.facilities : existing.facilities,
      status: body.status !== undefined ? body.status : existing.status,
      description: body.description !== undefined ? body.description : existing.description,
      specialHighlight: body.specialHighlight !== undefined ? body.specialHighlight : existing.specialHighlight,
      galleryImages: body.galleryImages !== undefined ? body.galleryImages : existing.galleryImages,
      mapsEmbedUrl: body.mapsEmbedUrl !== undefined ? body.mapsEmbedUrl : existing.mapsEmbedUrl,
    };

    const saved = await saveBranch(updatedBranch);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("[UPDATE BRANCH ERROR]", error);
    return NextResponse.json({ error: "Gagal menyimpan cabang" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteBranch(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[DELETE BRANCH ERROR]", error);
    return NextResponse.json({ error: "Gagal menghapus cabang" }, { status: 500 });
  }
}
