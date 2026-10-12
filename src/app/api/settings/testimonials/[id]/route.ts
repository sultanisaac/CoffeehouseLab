import { NextResponse } from "next/server";
import { getTestimonialById, saveTestimonial, deleteTestimonial, Testimonial } from "@/lib/redis";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const data = await req.json();
    const id = (await params).id;
    const existing = await getTestimonialById(id);
    
    if (!existing) {
      return NextResponse.json({ error: "Testimonial not found" }, { status: 404 });
    }

    const updated: Testimonial = {
      ...existing,
      ...data,
      id: id // Ensure ID cannot be changed
    };

    const saved = await saveTestimonial(updated);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("Error updating testimonial:", error);
    return NextResponse.json(
      { error: "Failed to update testimonial" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = (await params).id;
    await deleteTestimonial(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting testimonial:", error);
    return NextResponse.json(
      { error: "Failed to delete testimonial" },
      { status: 500 }
    );
  }
}
