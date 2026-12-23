import CinematicIntro from "@/components/CinematicIntro";
import DynamicHome from "@/components/DynamicHome";
import { Closing } from "@/components/HomeSections";
import OutdoorMosaic from "@/components/OutdoorMosaic";
import PhotoTiles from "@/components/PhotoTiles";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SocialReels from "@/components/SocialReels";

/**
 * The homepage.
 *
 *   1. hero slideshow + category rows  — admin-controlled (DynamicHome)
 *   2. the four categories, as photographs
 *   3. the journal spread
 *   4. closing                         — full-bleed photograph
 *
 * Only the first block sells. The rest is story, learning and service, which is
 * what stops the page reading as an endless catalogue. The retired category
 * showcase and product editorial are gone — the admin's own category rows
 * already cover product discovery, and doing it twice on one page was the
 * redundancy the brief warns against.
 */
export default function Page() {
  return (
    <>
      {/* Mounted here rather than in the root layout: this is a title
          sequence, and it runs on the landing page only. */}
      <CinematicIntro />
      <SiteHeader />
      <main>
        <DynamicHome />
        <PhotoTiles />
        <OutdoorMosaic />
        <SocialReels />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}