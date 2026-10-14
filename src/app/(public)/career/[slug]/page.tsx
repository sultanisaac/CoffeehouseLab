import { notFound } from "next/navigation";
import { getCareerById } from "@/lib/redis";
import CareerDetailClient from "./CareerDetailClient";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const career = await getCareerById(slug);
  
  if (!career || !career.isActive) {
    return { title: "Position Not Found | Coffeehouse Lab" };
  }
  
  return {
    title: `${career.title} | Coffeehouse Lab Careers`,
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
