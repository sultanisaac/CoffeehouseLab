import { getAllEventPromos } from "@/lib/redis";
import EventPromoCarousel from "./EventPromoCarousel";

export default async function EventSection() {
  const allEvents = await getAllEventPromos();
  const activeEvents = allEvents.filter((event) => event.isActive);

  if (activeEvents.length === 0) return null;

  return <EventPromoCarousel events={activeEvents} />;
}
