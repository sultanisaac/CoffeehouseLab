import { NextResponse } from "next/server";
import { saveCareer, deleteCareer, getCareerById, Career } from "@/lib/redis";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await req.json();

    const existing = await getCareerById(id);
    if (!existing) {
      return NextResponse.json({ error: "Career not found" }, { status: 404 });
    }

    const career: Career = {
      ...existing,
      title: data.title,
      type: data.type,
      location: data.location,
      description: data.description,
      requirements: data.requirements || [],
      isActive: data.isActive,
      imageUrl: data.imageUrl ?? "",
    };

    const saved = await saveCareer(career);

    return NextResponse.json(saved);
  } catch (error) {
    console.error("Error updating career:", error);
    return NextResponse.json(
      { error: "Failed to update career" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteCareer(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting career:", error);
    return NextResponse.json(
      { error: "Failed to delete career" },
      { status: 500 }
    );
  }
}
