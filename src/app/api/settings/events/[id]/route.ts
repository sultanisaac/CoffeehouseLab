import { NextResponse } from "next/server";
import { saveEventPromo, deleteEventPromo, getEventPromoById, EventPromoItem } from "@/lib/redis";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await req.json();

    const existing = await getEventPromoById(id);
    if (!existing) {
      return NextResponse.json({ error: "Event promo not found" }, { status: 404 });
    }

    const updatedPromo: EventPromoItem = {
      ...existing,
      title: data.title ?? existing.title,
      subtitle: data.subtitle ?? existing.subtitle,
      badgeIcon: data.badgeIcon ?? existing.badgeIcon,
      badgeText: data.badgeText ?? existing.badgeText,
      heading: data.heading ?? existing.heading,
      imageUrl: data.imageUrl ?? existing.imageUrl,
      description: data.description ?? existing.description,
      locationName: data.locationName ?? existing.locationName,
      locationText: data.locationText ?? existing.locationText,
      locationUrl: data.locationUrl ?? existing.locationUrl,
      timeName: data.timeName ?? existing.timeName,
      timeText: data.timeText ?? existing.timeText,
      reminderText: data.reminderText ?? existing.reminderText,
      hashtags: data.hashtags ?? existing.hashtags,
      isActive: data.isActive !== undefined ? data.isActive : existing.isActive,
    };

    const saved = await saveEventPromo(updatedPromo);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("Error updating event promo:", error);
    return NextResponse.json(
      { error: "Failed to update event promo" },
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
    await deleteEventPromo(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting event promo:", error);
    return NextResponse.json(
      { error: "Failed to delete event promo" },
      { status: 500 }
    );
  }
}
