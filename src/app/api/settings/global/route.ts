import { NextResponse } from "next/server";
import { getGlobalSettings, setGlobalSettings } from "@/lib/redis";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const settings = await getGlobalSettings();
    return NextResponse.json(settings);
  } catch (error) {
    console.error("[GET GLOBAL SETTINGS ERROR]", error);
    return NextResponse.json({ error: "Gagal memuat pengaturan" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { promoPopup, eventPromo, aboutSettings } = body;

    const currentSettings = await getGlobalSettings();

    const newSettings = {
      ...currentSettings,
      promoPopup: promoPopup !== undefined ? promoPopup : currentSettings.promoPopup,
      eventPromo: eventPromo !== undefined ? eventPromo : currentSettings.eventPromo,
      aboutSettings: aboutSettings !== undefined ? aboutSettings : currentSettings.aboutSettings,
    };

    const updated = await setGlobalSettings(newSettings);
    return NextResponse.json(updated);
  } catch (error) {
    console.error("[PUT GLOBAL SETTINGS ERROR]", error);
    return NextResponse.json({ error: "Gagal menyimpan pengaturan" }, { status: 500 });
  }
}
