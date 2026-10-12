import { notFound } from "next/navigation";
import { getCareerById } from "@/lib/redis";
import CareerDetailClient from "./CareerDetailClient";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const career = await getCareerById(slug);
  
  if (!career || !career.isActive) {
    return { title: "Lowongan Tidak Ditemukan | FreeNow Bakery" };
  }
  
  return {
    title: `Lowongan: ${career.title} | FreeNow Bakery`,
    description: career.description,
  };
}

export default async function CareerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const career = await getCareerById(slug);

  if (!career || !career.isActive) {
    notFound();
  }

  return <CareerDetailClient career={career} />;
}
