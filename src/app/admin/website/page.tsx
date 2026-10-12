import { getGlobalSettings, getAllCareers, getAllTestimonials, getAllEventPromos } from "@/lib/redis";
import { getAdminInfo } from "@/lib/adminAuth";
import WebsiteClient from "./WebsiteClient";

export const dynamic = "force-dynamic";

export default async function WebsitePage() {
  const [globalSettings, careers, testimonials, eventPromos, adminInfo] = await Promise.all([
    getGlobalSettings(),
    getAllCareers(),
    getAllTestimonials(),
    getAllEventPromos(),
    getAdminInfo(),
  ]);

  return (
    <WebsiteClient
      initialGlobalSettings={globalSettings}
      initialCareers={careers}
      initialTestimonials={testimonials}
      initialEventPromos={eventPromos}
      adminId={adminInfo.id}
    />
  );
}

