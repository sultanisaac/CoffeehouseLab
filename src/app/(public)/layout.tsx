import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PromoPopupModal from "@/components/layout/PromoPopupModal";
import { getGlobalSettings } from "@/lib/redis";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const globalSettings = await getGlobalSettings();

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <PromoPopupModal settings={globalSettings?.promoPopup} />
    </>
  );
}
