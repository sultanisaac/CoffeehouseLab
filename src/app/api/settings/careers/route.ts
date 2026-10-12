import { NextResponse } from "next/server";
import { getAllCareers, saveCareer, Career, getCareerById } from "@/lib/redis";

export async function GET() {
  try {
    const careers = await getAllCareers();
    return NextResponse.json(careers);
  } catch (error) {
    console.error("Error fetching careers:", error);
    return NextResponse.json(
      { error: "Failed to fetch careers" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // Create a slug from the title
    let id = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    
    // Ensure slug is unique
    const existing = await getCareerById(id);
    if (existing) {
      id = `${id}-${Date.now().toString().slice(-4)}`;
    }

    const career: Career = {
      id,
      title: data.title,
      type: data.type,
      location: data.location,
      description: data.description,
      requirements: data.requirements || [],
      isActive: data.isActive ?? true,
      imageUrl: data.imageUrl,
      createdAt: new Date().toISOString()
    };

    const saved = await saveCareer(career);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("Error creating career:", error);
    return NextResponse.json(
      { error: "Failed to create career" },
      { status: 500 }
    );
  }
}
