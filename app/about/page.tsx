import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BRAND } from "@/lib/site";
import cs from "@/styles/cinematic-store.module.css";
import s from "@/styles/page.module.css";

export const metadata: Metadata = {
  title: "About Us — Team Big Man Guns",
  description:
    "Meet Team Big Man Guns in Chandigarh. A passionate community of marksmen, armourers, and sport shooting enthusiasts dedicated to precision and safety.",
  alternates: { canonical: "/about" },
};

const PILLARS = [
  {
    n: "01",
    title: "Artisan Gunsmithing & Hand-Selected Gear",
    body:
      "Every match airgun, tactical knife, optic, and protective case we carry is personally inspected, calibrated, and held to the highest standard of durability and precision.",
  },
  {
    n: "02",
    title: "Uncompromising Safety & Indian Law",
    body:
      "We believe true mastery begins with responsibility. We guide every shooter through universal handling discipline and full compliance under the Indian Arms Act 1959.",
  },
  {
    n: "03",
    title: "A Genuine Marksmanship Family",
    body:
      "Shooting is more than a sport — it is a discipline that builds focus, patience, and character. We treat every customer who walks through our doors as a member of our team.",
  },
  {
    n: "04",
    title: "Lifelong Mentorship & Direct Guidance",
    body:
      "From selecting your very first target pistol to maintaining seals through harsh subcontinental summers, our armourers are only a phone call or showroom visit away.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* ── Cinematic About Hero Banner ── */}
        <section className={cs.hero} aria-labelledby="about-hero-title">
          <Image
            src="/banners/about-hero.jpg"
            alt="Team Big Man Guns Showroom and Workshop"
            fill
            priority
            sizes="100vw"
            className={cs.heroImg}
          />
          <div className={cs.heroScrim} />
          <div className={cs.heroInner}>
            <p className={cs.heroEye}>Our Heritage &amp; Community</p>
            <h1 className={cs.heroTitle} id="about-hero-title">
              TEAM BIG MAN GUNS: BE A PART OF US
            </h1>
            <div className={cs.heroRule} />
          </div>
        </section>

        {/* ── Personal Story & Mission ── */}
        <section className={s.section}>
          <div className={s.aboutStory}>
            <div className={s.aboutPullQuote}>
              <p className={s.aboutEye}>Our Story</p>
              <blockquote className={s.aboutQuote}>
                &ldquo;We are not a shop. We are a community of shooters who happen to run one.&rdquo;
              </blockquote>
            </div>
            <div className={s.aboutBody}>
              <h2 className={s.h2}>A Marksmanship Family in Chandigarh</h2>
              <p style={{ fontSize: "1.05rem", lineHeight: "1.72", color: "var(--bmg-ink-soft)", margin: "0 0 16px" }}>
                At <strong>Big Man Guns</strong>, we are more than importers and equipment dealers — we are shooters, armourers, and range enthusiasts who live and breathe precision sporting culture. Based in Sector 9C, Chandigarh, we established Big Man Guns to create a trusted sanctuary where civilian shooters, athletes, and prospective owners can access world-class sporting goods with honest, unvarnished guidance.
              </p>
              <p style={{ fontSize: "1.02rem", lineHeight: "1.72", color: "var(--bmg-ink-soft)", margin: 0 }}>
                Whether you are an aspiring athlete aiming for your first national 10m medal, a responsible homeowner learning statutory compliance, or an outdoor enthusiast seeking rugged everyday carry gear, we believe you deserve equipment that performs flawlessly — backed by people who genuinely care about your safety and progress.
              </p>
            </div>
          </div>
        </section>

        {/* ── Four Core Pillars ── */}
        <section className={s.sectionDark}>
          <div className={s.sectionInner}>
            <p className={s.sectionEye}>What Defines Us</p>
            <h2 className={s.sectionHeadingLight}>Four Pillars of Big Man Guns</h2>
            <div className={s.values}>
              {PILLARS.map((v) => (
                <article key={v.n} className={s.value}>
                  <span className={s.valueNum}>{v.n}</span>
                  <h3 className={s.valueTitle}>{v.title}</h3>
                  <p className={s.valueBody}>{v.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Chandigarh Showroom & Invitation ── */}
        <section className={s.section}>
          <div className={s.showroomWrap}>
            <div className={s.showroomMain}>
              <p className={s.showroomEye}>
                CHANDIGARH SHOWROOM // JOIN THE TRADITION
              </p>
              <h2 className={s.showroomTitle}>
                Ready to Step on the Line?
              </h2>
              <p className={s.showroomBody}>
                Visit our showroom at {BRAND.addressLine}, connect with our certified armourers, or book a private consultation. We are honoured to welcome you to Team Big Man Guns.
              </p>
              <div className={s.showroomActions}>
                <Link className={s.btnBoxyYellow} href="/store">
                  Explore The Arsenal →
                </Link>
                <Link className={s.btnBoxyGhost} href="/training">
                  Specialized Training →
                </Link>
                <Link className={s.btnBoxyGhost} href="/contact">
                  Speak to our Team →
                </Link>
              </div>
            </div>

            <div className={s.showroomCard}>
              <p className={s.showroomCardHeader}>Flagship Boutique</p>
              <p className={s.showroomCardAddress}>{BRAND.addressLine}</p>
              <p className={s.showroomCardSub}>
                10m ISSF Olympic Target Arms · Civilian Defensive Systems · Armourer Zeroing &amp; Fitting
              </p>
              <a href={BRAND.phoneHref} className={s.showroomCardPhone}>
                +91 {BRAND.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
