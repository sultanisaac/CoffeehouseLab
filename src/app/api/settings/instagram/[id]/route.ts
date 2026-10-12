import { NextResponse } from "next/server";
import { deleteInstagramPost, getInstagramPosts, saveInstagramPost, redis } from "@/lib/redis";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const id = resolvedParams.id;
    await deleteInstagramPost(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting Instagram post:", error);
    return NextResponse.json({ error: "Failed to delete Instagram post" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const id = resolvedParams.id;
    const body = await request.json();
    
    // Get existing to merge updates
    const existingStr = await redis.get(`instagram:${id}`);
    if (!existingStr) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    const existing = existingStr as any;
    
    const updatedPost = { ...existing, ...body, id }; // retain same ID
    await redis.set(`instagram:${id}`, updatedPost);

    return NextResponse.json(updatedPost);
  } catch (error) {
    console.error("Error updating Instagram post:", error);
    return NextResponse.json({ error: "Failed to update Instagram post" }, { status: 500 });
  }
}
