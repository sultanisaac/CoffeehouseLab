import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60; // Allow sufficient time for large image uploads

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "File gambar tidak ditemukan." }, { status: 400 });
    }

    const apiKey = process.env.IMGBB_API_KEY || "4a3d5bdaa25b64bcea8da70a27405886";
    if (!apiKey) {
      return NextResponse.json(
        { error: "Konfigurasi IMGBB_API_KEY belum disetel di file .env server." },
        { status: 500 }
      );
    }

    const imgbbFormData = new FormData();
    imgbbFormData.append("image", file);
    imgbbFormData.append("key", apiKey);

    const res = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      body: imgbbFormData,
    });

    const data = await res.json();
    if (!data.success) {
      const errMsg = data.error?.message || "Gagal mengunggah gambar ke server ImgBB.";
      return NextResponse.json({ error: errMsg }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      url: data.data.url,
      display_url: data.data.display_url,
    });
  } catch (error: any) {
    console.error("[UPLOAD API ERROR]", error);
    return NextResponse.json(
      { error: error.message || "Terjadi kesalahan internal saat mengunggah file." },
      { status: 500 }
    );
  }
}
