import { NextResponse } from "next/server";
import { deleteCategory, saveCategory, DynamicCategory } from "@/lib/redis";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const data: DynamicCategory = await req.json();
    const resolvedParams = await params;
    
    // Ensure the ID in URL matches the payload ID
    if (data.id !== resolvedParams.id) {
      return NextResponse.json({ error: "ID kategori tidak cocok" }, { status: 400 });
    }

    const updatedCategory = await saveCategory(data);
    return NextResponse.json({ category: updatedCategory });
  } catch (error) {
    return NextResponse.json({ error: "Gagal memperbarui kategori" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;
    await deleteCategory(resolvedParams.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menghapus kategori" }, { status: 500 });
  }
}
