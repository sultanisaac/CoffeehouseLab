import { NextResponse } from "next/server";
import { getCategories, saveCategory, DynamicCategory } from "@/lib/redis";

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json({ categories });
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengambil kategori" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data: DynamicCategory = await req.json();
    
    if (!data.id || !data.name) {
      return NextResponse.json({ error: "ID dan nama kategori wajib diisi" }, { status: 400 });
    }

    const newCategory = await saveCategory(data);
    return NextResponse.json({ category: newCategory }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menyimpan kategori" }, { status: 500 });
  }
}
