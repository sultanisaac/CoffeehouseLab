import { NextResponse } from "next/server";
import { getAllToppings, saveTopping, Topping } from "@/lib/redis";

export async function GET() {
  try {
    const toppings = await getAllToppings();
    return NextResponse.json({ toppings });
  } catch (error) {
    return NextResponse.json({ error: "Gagal mengambil topping" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data: Topping = await req.json();
    
    if (!data.id || !data.name) {
      return NextResponse.json({ error: "ID dan nama topping wajib diisi" }, { status: 400 });
    }

    const newTopping = await saveTopping(data);
    return NextResponse.json({ topping: newTopping }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Gagal menyimpan topping" }, { status: 500 });
  }
}
