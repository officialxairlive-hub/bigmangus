import type { Metadata } from "next";
import Image from "next/image";
import EnquiryForm from "@/components/EnquiryForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { BRAND } from "@/lib/site";
import cs from "@/styles/cinematic-store.module.css";
import s from "@/styles/page.module.css";

export const metadata: Metadata = {
  title: "Contact & Concierge — Big Man Guns",
  description:
    "Speak directly with our arms specialists and sport shooting advisors. Call, email or visit our showroom at Sector 9C, Chandigarh.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* ── Cinematic Contact Hero Banner ── */}
        <section className={cs.hero} aria-labelledby="contact-hero-title">
          <Image
            src="/banners/contact-hero.jpg"
            alt="Big Man Guns Concierge Lounge"
            fill
            priority
            sizes="100vw"
            className={cs.heroImg}
          />
          <div className={cs.heroScrim} />
          <div className={cs.heroInner}>
            <p className={cs.heroEye}>Concierge &amp; Showroom Advisory</p>
            <h1 className={cs.heroTitle} id="contact-hero-title">
              CONNECT WITH OUR SPECIALISTS
            </h1>
            <div className={cs.heroRule} />
          </div>
        </section>

        <section className={s.section}>
          <div className={s.contactGrid}>
            {/* ── Left: contact methods ── */}
            <div>
              <p className={s.contactSectionLabel}>Get In Touch</p>
              <div className={s.contactCards}>
                <div className={s.contactCard}>
                  <span className={s.contactLabel}>Direct Telephone</span>
                  <span className={s.contactValue}>
                    <a href={BRAND.phoneHref}>+91 {BRAND.phone}</a>
                  </span>
                </div>

                <div className={s.contactCard}>
                  <span className={s.contactLabel}>WhatsApp Concierge</span>
                  <span className={s.contactValue}>
                    <a
                      href="https://wa.me/919851900002?text=Hello%20Big%20Man%20Guns%2C%20I%20would%20like%20to%20enquire%20about%20your%20products%20and%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat on WhatsApp
                    </a>
                  </span>
                </div>

                <div className={s.contactCard}>
                  <span className={s.contactLabel}>Electronic Mail</span>
                  <span className={s.contactValue}>
                    <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                  </span>
                </div>

                <div className={s.contactCard}>
                  <span className={s.contactLabel}>Showroom Address</span>
                  <span className={s.contactValue}>{BRAND.addressLine}</span>
                </div>
              </div>
            </div>

            {/* ── Right: enquiry form ── */}
            <div className={s.contactFormPanel}>
              <div className={s.contactFormHeader}>
                <p className={s.contactFormEye}>Equipment Enquiry</p>
                <h2 className={s.contactFormTitle}>Talk to a Specialist</h2>
                <p className={s.contactFormLead}>
                  Tell us what you&apos;re looking for — equipment, discipline, or accessories. Our team responds to every query directly.
                </p>
              </div>
              <div className={s.contactFormBody}>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
