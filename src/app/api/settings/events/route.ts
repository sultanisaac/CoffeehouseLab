import { NextResponse } from "next/server";
import { getAllEventPromos, saveEventPromo, EventPromoItem, getEventPromoById } from "@/lib/redis";

export async function GET() {
  try {
    const events = await getAllEventPromos();
    return NextResponse.json(events);
  } catch (error) {
    console.error("Error fetching event promos:", error);
    return NextResponse.json(
      { error: "Failed to fetch event promos" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // Create a slug from the title or headline
    const baseText = data.heading || data.title || "event-promo";
    let id = baseText
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    if (!id) id = "promo";

    // Ensure unique id
    const existing = await getEventPromoById(id);
    if (existing) {
      id = `${id}-${Date.now().toString().slice(-4)}`;
    }

    const promo: EventPromoItem = {
      id,
      title: data.title || "FREEN, KABAR BAIK! ❤️🍞",
      subtitle: data.subtitle || "Event & Promo Spesial",
      badgeIcon: data.badgeIcon || "🔥",
      badgeText: data.badgeText || "PROMO SPESIAL",
      heading: data.heading || "",
      imageUrl: data.imageUrl || "",
      description: data.description || "",
      locationName: data.locationName || "Lokasi",
      locationText: data.locationText || "",
      locationUrl: data.locationUrl || "",
      timeName: data.timeName || "Jam Operasional",
      timeText: data.timeText || "",
      reminderText: data.reminderText || "",
      hashtags: data.hashtags || "",
      isActive: data.isActive ?? true,
      createdAt: new Date().toISOString(),
    };

    const saved = await saveEventPromo(promo);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("Error creating event promo:", error);
    return NextResponse.json(
      { error: "Failed to create event promo" },
      { status: 500 }
    );
  }
}
