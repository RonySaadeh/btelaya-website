import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import AltitudeStatement from "@/components/sections/AltitudeStatement";
import Stays from "@/components/sections/Stays";
import Restaurant from "@/components/sections/Restaurant";
import Philosophy from "@/components/sections/Philosophy";
import Experiences from "@/components/sections/Experiences";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";
import Location from "@/components/sections/Location";
import ParallaxDivider from "@/components/ui/ParallaxDivider";

/**
 * Narrative journey:
 * 1. Hero           — Cinematic arrival. "You have entered the mountain."
 * 2. Intro          — Brief, emotional. The invitation.
 * 3. AltitudeStmt   — The credential moment. 1850m. Place. Data.
 * 4. [Cedar divider] — Atmospheric transition into stays.
 * 5. Stays          — Editorial panels. Tent and Bungalow.
 * 6. Restaurant     — Full-bleed cinematic dining.
 * 7. Philosophy     — Dark, emotional. The brand soul.
 * 8. [Night divider] — Stargazing transition to experiences.
 * 9. Experiences    — Photo grid. What you will do.
 * 10. Gallery       — Horizontal drag gallery. Visual feast.
 * 11. Contact       — Dark, premium. The invitation to arrive.
 * 12. Location      — Where to find us.
 */

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <AltitudeStatement />

      {/* Cedar forest — transition into stays */}
      <ParallaxDivider
        image="https://images.unsplash.com/photo-1448375240586-882707db888b?w=2000&q=85&auto=format&fit=crop"
        imageAlt="Ancient cedar forest surrounding Btelaya 1850"
        height="h-[380px] lg:h-[440px]"
        overlayIntensity="medium"
        quote="Where the cedar breathes, time slows."
        quoteAttribution="Btelaya 1850 · Ehden, Lebanon"
        bottomTint="cream"
      />

      <Stays />
      <Restaurant />
      <Philosophy />

      {/* Night sky — transition into experiences */}
      <ParallaxDivider
        image="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=2000&q=88&auto=format&fit=crop"
        imageAlt="Stars and Milky Way above Btelaya at 1850m altitude"
        height="h-[360px] lg:h-[420px]"
        overlayIntensity="strong"
        quote="At 1850m, the stars are closer than the city."
        quoteAttribution="Stargazing at Btelaya 1850"
        bottomTint="sand"
      />

      <Experiences />
      <Gallery />
      <Contact />
      <Location />
    </>
  );
}
