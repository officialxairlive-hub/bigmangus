"use client";

import { useHomeContent } from "@/lib/home-store";
import s from "@/styles/social-reels.module.css";

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

function PlayTriangle() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  );
}

export default function SocialReels() {
  const { socialReels } = useHomeContent();

  if (!socialReels.visible || socialReels.reels.length === 0) return null;

  const reels = socialReels.reels;

  return (
    <section className={`${s.section} bmg-on-carbon`} aria-labelledby="social-reels-title">
      <div className={s.inner}>
        <div className={s.head}>
          <div>
            <p className={s.eyebrow}>{socialReels.eyebrow}</p>
            <h2 id="social-reels-title" className={s.title}>
              {socialReels.title}
            </h2>
          </div>

          <div className={s.handles}>
            <a
              href={socialReels.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={s.handleLink}
            >
              <InstagramIcon />
              <span>{socialReels.instagramHandle}</span>
            </a>
            <a
              href={socialReels.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={s.handleLink}
            >
              <YouTubeIcon />
              <span>{socialReels.youtubeHandle}</span>
            </a>
          </div>
        </div>

        <div className={s.viewport}>
          <div className={s.grid}>
            {[...reels, ...reels].map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${s.card} ${idx >= reels.length ? s.dupCard : ""}`}
                aria-hidden={idx >= reels.length ? true : undefined}
                tabIndex={idx >= reels.length ? -1 : undefined}
              >
                <video
                  src={item.video}
                  poster={item.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  className={s.video}
                  aria-hidden="true"
                />
                <div className={s.scrim} />

                <div className={s.topBar}>
                  <span className={s.badge}>
                    {item.platform === "instagram" ? <InstagramIcon /> : <YouTubeIcon />}
                    <span>{item.label}</span>
                  </span>
                  <span className={s.playIcon}>
                    <PlayTriangle />
                  </span>
                </div>

                <div className={s.bottom}>
                  <h3 className={s.caption}>{item.title}</h3>
                  <span className={s.cta}>
                    {item.platform === "instagram" ? "Watch on Instagram →" : "Watch on YouTube →"}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
