import { NextResponse } from "next/server";
import { getInstagramPosts, saveInstagramPost, seedInstagramPosts, redis, InstagramPost } from "@/lib/redis";

export async function GET() {
  try {
    let posts = await getInstagramPosts();
    // Auto-seed if empty
    if (posts.length === 0) {
      await seedInstagramPosts();
      posts = await getInstagramPosts();
    }
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Error fetching Instagram posts:", error);
    return NextResponse.json({ error: "Failed to fetch Instagram posts" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { imageUrl, color, order } = body;

    if (!imageUrl) {
      return NextResponse.json({ error: "imageUrl is required" }, { status: 400 });
    }

    const posts = await getInstagramPosts();
    if (posts.length >= 9) {
      return NextResponse.json({ error: "Maximum 9 Instagram posts allowed" }, { status: 400 });
    }

    let postOrder = order;
    if (typeof order !== "number") {
      postOrder = posts.length > 0 ? Math.max(...posts.map(p => p.order)) + 1 : 0;
    }

    const newPost = await saveInstagramPost({
      imageUrl,
      color: color || "#F5F7FB",
      order: postOrder,
    });

    return NextResponse.json(newPost);
  } catch (error) {
    console.error("Error creating Instagram post:", error);
    return NextResponse.json({ error: "Failed to create Instagram post" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { posts } = body;

    if (!Array.isArray(posts)) {
      return NextResponse.json({ error: "posts array is required" }, { status: 400 });
    }

    for (const item of posts) {
      if (item && item.id) {
        const existing = await redis.get<InstagramPost>(`instagram:${item.id}`);
        if (existing) {
          await redis.set(`instagram:${item.id}`, { ...existing, order: item.order });
        }
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error updating Instagram posts order:", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}

