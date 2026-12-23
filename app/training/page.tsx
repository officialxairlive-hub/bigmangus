import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import TrainingInquiryForm from "@/components/TrainingInquiryForm";
import { ArrowIcon } from "@/components/icons";
import cs from "@/styles/cinematic-store.module.css";
import s from "@/styles/page.module.css";

export const metadata: Metadata = {
  title: "Training, Field Guides & Academy — Big Man Guns",
  description:
    "Practical training guides, universal safety discipline, statutory Arms Act compliance, and specialized 1-on-1 marksmanship training in Chandigarh.",
  alternates: { canonical: "/training" },
};

const ARTICLES = [
  {
    slug: "the-four-rules",
    title: "The Four Rules, and Why They Are Not Optional",
    tag: "Safety · Fundamentals",
    readTime: "6 Min Read",
    excerpt:
      "Every handling habit worth having comes out of four immutable sentences. Master these before anything else.",
    cover: "/articles/safety-four-rules.jpg",
  },
  {
    slug: "airgun-care-in-an-indian-summer",
    title: "Looking After an Airgun Through an Indian Summer",
    tag: "Care · Maintenance",
    readTime: "8 Min Read",
    excerpt:
      "Heat and subcontinental humidity degrade springs, seals and bluing. A disciplined 4-minute routine keeps a gun shooting straight for decades.",
    cover: "/articles/airgun-summer-care.jpg",
  },
  {
    slug: "what-the-arms-act-covers",
    title: "What the Arms Act Covers, and What It Does Not",
    tag: "Law · Statutory Compliance",
    readTime: "5 Min Read",
    excerpt:
      "Airguns below the prescribed energy threshold sit outside the Arms Act. That is a fact about the law, not a licence to be careless.",
    cover: "/articles/arms-act-legal.jpg",
  },
];

export default function TrainingPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* ── Cinematic Hero Banner (Consistent with Store / Sub-Store Banners) ── */}
        <section className={cs.hero} aria-labelledby="training-hero-title">
          <Image
            src="/banners/training-hero.jpg"
            alt="Big Man Guns Shooting Academy"
            fill
            priority
            sizes="100vw"
            className={cs.heroImg}
          />
          <div className={cs.heroScrim} />
          <div className={cs.heroInner}>
            <h1 className={cs.heroTitle} id="training-hero-title">
              PRECISION MARKSMANSHIP &amp; SAFETY
            </h1>
            <div className={cs.heroRule} />
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "16px" }}>
              <a
                href="#field-guides"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "11px 24px",
                  borderRadius: "0",
                  background: "#FFE500",
                  color: "#000000",
                  border: "2px solid #FFE500",
                  fontFamily: "var(--font-display)",
                  fontSize: "13px",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  textDecoration: "none",
                  boxShadow: "3px 3px 0 #000000",
                }}
              >
                Read Field Guides ↓
              </a>
              <a
                href="#specialized-training"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "11px 24px",
                  borderRadius: "0",
                  background: "rgba(0, 0, 0, 0.4)",
                  color: "#ffffff",
                  border: "2px solid #ffffff",
                  fontFamily: "var(--font-display)",
                  fontSize: "13px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  textDecoration: "none",
                  boxShadow: "3px 3px 0 rgba(0, 0, 0, 0.5)",
                }}
              >
                Ask for Specialized Training ↓
              </a>
            </div>
          </div>
        </section>

        {/* ── Section 1: Field Guides & Educational Articles ── */}
        <section className={s.curriculumSection} id="field-guides" aria-labelledby="field-guides-title">
          <div className={s.curriculumHead}>
            <div>
              <p className={s.curriculumKicker}>ESSENTIAL READING // CERTIFIED ARMOURER DISPATCHES</p>
              <h2 className={s.curriculumTitle} id="field-guides-title">
                TRAINING &amp; SAFETY FIELD GUIDES
              </h2>
            </div>
            <p className={s.curriculumNote}>
              Practical knowledge on universal handling protocols, climate maintenance, and statutory Arms Act compliance written for Indian shooters.
            </p>
          </div>

          <div className={s.curriculumGrid}>
            {ARTICLES.map((art) => (
              <article className={s.curriculumCard} key={art.slug}>
                <div className={s.curriculumFrame}>
                  <Image
                    src={art.cover}
                    alt={art.title}
                    fill
                    sizes="(max-width: 960px) 100vw, 33vw"
                    className={s.curriculumImg}
                  />
                  <div className={s.moduleBadgeOverlay}>
                    <span className={s.moduleNumberBadge}>{art.tag}</span>
                  </div>
                </div>

                <div className={s.curriculumBody}>
                  <div className={s.curriculumMetaRow}>
                    <span className={s.levelTag}>FIELD GUIDE</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h3 className={s.curriculumCardTitle}>{art.title}</h3>
                  <p className={s.curriculumDesc}>{art.excerpt}</p>

                  <Link
                    className={s.curriculumBtn}
                    href={`/training/${art.slug}`}
                    aria-label={`Read ${art.title}`}
                  >
                    Read Guide <ArrowIcon width={14} height={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Section 2: Ask for Specialized Training (Official Light Theme Intake Dossier) ── */}
        <section
          className={s.curriculumSection}
          id="specialized-training"
          aria-labelledby="specialized-training-title"
          style={{ paddingTop: 0 }}
        >
          <div
            style={{
              background: "#ffffff",
              color: "#0a0a0a",
              padding: "clamp(20px, 4.5vw, 60px) clamp(14px, 3.8vw, 52px)",
              borderRadius: "0",
              border: "2px solid #1a1a1a",
              boxShadow: "6px 6px 0px rgba(0, 0, 0, 0.08)",
              boxSizing: "border-box",
              maxWidth: "100%",
              overflow: "hidden",
            }}
          >
            <div style={{ maxWidth: "780px", marginBottom: "32px" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "4px 10px",
                  background: "#1a1a1a",
                  color: "#FFE500",
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  marginBottom: "14px",
                }}
              >
                <span>FORM TR-01</span>
                <span style={{ opacity: 0.5 }}>//</span>
                <span>STATUTORY INTAKE DOSSIER</span>
              </div>
              <h2
                id="specialized-training-title"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(30px, 4.2vw, 52px)",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  textTransform: "uppercase",
                  color: "#0a0a0a",
                  lineHeight: 1.05,
                  marginBottom: "14px",
                }}
              >
                ASK FOR SPECIALIZED TRAINING
              </h2>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.65,
                  color: "#444444",
                  margin: 0,
                }}
              >
                Looking for customized 1-on-1 instruction? Whether preparing for state/national 10m Olympic trials, learning safe civilian firearm handling as a licence holder, or mastering zeroing and optics calibration, our certified coaches create a program tailored to your exact discipline.
              </p>
            </div>

            {/* Specialized Intake Form */}
            <TrainingInquiryForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
