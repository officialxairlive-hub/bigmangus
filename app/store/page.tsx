import type { Metadata } from "next";
import CinematicStore from "@/components/CinematicStore";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Store — Big Man Guns",
  description:
    "Precision air rifles, air pistols, EDC gear, tactical storage, self-defence and branded merchandise — quoted on enquiry, Arms Act 2016 compliant.",
};

export default function StorePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <CinematicStore />
      </main>
      <SiteFooter />
    </>
  );
}
