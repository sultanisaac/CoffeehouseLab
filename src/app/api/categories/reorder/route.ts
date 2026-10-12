import { NextResponse } from "next/server";
import { getCategories, saveCategory } from "@/lib/redis";

export async function POST(req: Request) {
  try {
    const { categoryIds }: { categoryIds: string[] } = await req.json();
    
    if (!categoryIds || !Array.isArray(categoryIds)) {
      return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
    }

    // Fetch all existing categories to update them
    const allCategories = await getCategories();
    
    // Map them by ID for quick access
    const categoriesMap = new Map(allCategories.map(c => [c.id, c]));
    
    const updatedCategories = [];
    
    // Update their order based on the index in the array
    for (let i = 0; i < categoryIds.length; i++) {
      const id = categoryIds[i];
      const category = categoriesMap.get(id);
      
      if (category) {
        // Only save if the order has actually changed to save Redis calls
        if (category.order !== i + 1) {
          category.order = i + 1;
          await saveCategory(category);
        }
        updatedCategories.push(category);
      }
    }

    return NextResponse.json({ 
      success: true, 
      categories: updatedCategories.sort((a, b) => a.order - b.order) 
    }, { status: 200 });
    
  } catch (error) {
    console.error("Error reordering categories:", error);
    return NextResponse.json({ error: "Gagal menyusun ulang kategori" }, { status: 500 });
  }
}
