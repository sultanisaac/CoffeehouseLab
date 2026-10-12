import { NextResponse } from "next/server";
import { getAllTestimonials, saveTestimonial, Testimonial } from "@/lib/redis";

export async function GET() {
  try {
    const testimonials = await getAllTestimonials();
    return NextResponse.json(testimonials);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return NextResponse.json(
      { error: "Failed to fetch testimonials" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // Generate a simple ID
    const id = `testimoni-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6)}`;

    const testimonial: Testimonial = {
      id,
      name: data.name,
      review: data.review,
      rating: data.rating,
      source: data.source || "",
      avatarUrl: data.avatarUrl || "",
      isActive: data.isActive ?? true,
      createdAt: new Date().toISOString()
    };

    const saved = await saveTestimonial(testimonial);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("Error creating testimonial:", error);
    return NextResponse.json(
      { error: "Failed to create testimonial" },
      { status: 500 }
    );
  }
}
