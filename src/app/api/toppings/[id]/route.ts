import { NextResponse } from "next/server";
import { deleteTopping, saveTopping, Topping } from "@/lib/redis";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const data: Topping = await req.json();
    const resolvedParams = await params;
    
    // Ensure the ID in URL matches the payload ID
    if (data.id !== resolvedParams.id) {
      return NextResponse.json({ error: "ID topping tidak cocok" }, { status: 400 });
    }

    const updatedTopping = await saveTopping(data);
    return NextResponse.json({ topping: updatedTopping });
  } catch (error) {
    return NextResponse.json({ error: "Gagal memperbarui topping" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const resolvedParams = await params;
    await deleteTopping(resolvedParams.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menghapus topping" }, { status: 500 });
  }
}
