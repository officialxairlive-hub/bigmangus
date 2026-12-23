"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DEFAULT_HOME_CONTENT,
  ROW_COUNT_MAX,
  ROW_COUNT_MIN,
  ROW_FAMILY_OPTIONS,
  type BrandContent,
  type ClosingContent,
  type HeroContent,
  type HomeContent,
  type HomeRow,
  type JournalSectionContent,
  type PhotoTileItem,
  type SocialReelItem,
  type SocialReelsContent,
} from "@/lib/home-content";
import { FAMILY_LABELS, PRODUCTS } from "@/lib/products";
import {
  readHomeContent,
  resetHomeContent,
  writeHomeContent,
} from "@/lib/home-store";
import s from "@/styles/admin/homepage.module.css";

type TabId = "hero" | "rows" | "tiles" | "journal" | "social" | "closing";

const TABS: { id: TabId; label: string }[] = [
  { id: "hero", label: "1. Hero Banner" },
  { id: "rows", label: "2. Product Rows" },
  { id: "tiles", label: "3. Category Tiles" },
  { id: "journal", label: "4. Journal Section" },
  { id: "social", label: "5. Social & Reels" },
  { id: "closing", label: "6. Closing & Contact" },
];

export default function AdminHomepage() {
  const [draft, setDraft] = useState<HomeContent>(DEFAULT_HOME_CONTENT);
  const [activeTab, setActiveTab] = useState<TabId>("hero");
  const [saved, setSaved] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    setDraft(readHomeContent());
    if (typeof window !== "undefined") {
      const param = new URLSearchParams(window.location.search).get("tab") as TabId | null;
      if (param && TABS.some((t) => t.id === param)) {
        setActiveTab(param);
      }
    }
  }, []);

  const touch = () => {
    setSaved(false);
    setDirty(true);
    setNote(null);
  };

  /* ---------- section updaters ---------- */

  const patchHero = (patch: Partial<HeroContent>) => {
    touch();
    setDraft((d) => ({ ...d, hero: { ...d.hero, ...patch } }));
  };

  const patchRow = (i: number, patch: Partial<HomeRow>) => {
    touch();
    setDraft((d) => ({
      ...d,
      rows: d.rows.map((r, j) => (j === i ? { ...r, ...patch } : r)),
    }));
  };

  const moveRow = (i: number, delta: number) => {
    touch();
    setDraft((d) => {
      const next = [...d.rows];
      const j = i + delta;
      if (j < 0 || j >= next.length) return d;
      [next[i], next[j]] = [next[j], next[i]];
      return { ...d, rows: next };
    });
  };

  const removeRow = (i: number) => {
    touch();
    setDraft((d) => ({ ...d, rows: d.rows.filter((_, j) => j !== i) }));
  };

  const addRow = () => {
    touch();
    setDraft((d) => ({
      ...d,
      rows: [
        ...d.rows,
        {
          id: `row-${Math.random().toString(36).slice(2, 8)}`,
          title: "New Row",
          subtitle: "",
          family: "all",
          count: 4,
          marquee: false,
          visible: true,
        },
      ],
    }));
  };

  const patchTile = (i: number, patch: Partial<PhotoTileItem>) => {
    touch();
    setDraft((d) => ({
      ...d,
      tilesSection: {
        ...d.tilesSection,
        tiles: d.tilesSection.tiles.map((t, j) => (j === i ? { ...t, ...patch } : t)),
      },
    }));
  };

  const patchJournal = (patch: Partial<JournalSectionContent>) => {
    touch();
    setDraft((d) => ({
      ...d,
      journalSection: { ...d.journalSection, ...patch },
    }));
  };

  const patchSocial = (patch: Partial<SocialReelsContent>) => {
    touch();
    setDraft((d) => ({
      ...d,
      socialReels: { ...d.socialReels, ...patch },
    }));
  };

  const patchReel = (i: number, patch: Partial<SocialReelItem>) => {
    touch();
    setDraft((d) => ({
      ...d,
      socialReels: {
        ...d.socialReels,
        reels: d.socialReels.reels.map((r, j) => (j === i ? { ...r, ...patch } : r)),
      },
    }));
  };

  const addReel = () => {
    touch();
    setDraft((d) => ({
      ...d,
      socialReels: {
        ...d.socialReels,
        reels: [
          ...d.socialReels.reels,
          {
            id: `reel-${Date.now()}`,
            platform: "instagram",
            label: "Instagram Reel",
            title: "New Video Feature",
            href: d.socialReels.instagramUrl,
            video: "/media/hero-seq-1.mp4",
            poster: "/media/hero-seq-poster.jpg",
          },
        ],
      },
    }));
  };

  const removeReel = (i: number) => {
    touch();
    setDraft((d) => ({
      ...d,
      socialReels: {
        ...d.socialReels,
        reels: d.socialReels.reels.filter((_, j) => j !== i),
      },
    }));
  };

  const patchClosing = (patch: Partial<ClosingContent>) => {
    touch();
    setDraft((d) => ({ ...d, closing: { ...d.closing, ...patch } }));
  };

  const patchBrand = (patch: Partial<BrandContent>) => {
    touch();
    setDraft((d) => ({ ...d, brand: { ...d.brand, ...patch } }));
  };

  /* ---------- persistence ---------- */

  const save = () => {
    writeHomeContent(draft);
    setSaved(true);
    setDirty(false);
    setNote(null);
  };

  const reset = () => {
    resetHomeContent();
    setDraft(DEFAULT_HOME_CONTENT);
    setSaved(false);
    setDirty(false);
    setNote("Reset to default website content.");
  };

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bmg-website-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={s.page}>
      <div className={s.headerRow}>
        <div>
          <h1 className={s.title}>Edit Website</h1>
          <p className={s.lead}>
            Select any section below to edit headlines, buttons, videos, category tiles, social handles, and store contact details.
          </p>
        </div>
      </div>

      <p className={s.notice}>
        <strong>Browser Storage Mode:</strong> Changes saved here update the live website immediately in this browser. Use <strong>Export Backup</strong> to download your settings as JSON anytime.
      </p>

      {/* Sticky Action Bar */}
      <div className={s.actions}>
        <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={save}>
          Save All Changes
        </button>
        <a className={s.btn} href="/" target="_blank" rel="noreferrer">
          Open Live Website ↗
        </a>
        <button type="button" className={s.btn} onClick={exportBackup}>
          Export Backup
        </button>
        <button type="button" className={`${s.btn} ${s.btnDanger}`} onClick={reset}>
          Reset Defaults
        </button>
        {saved && <span className={s.saved}>✓ Saved to Site</span>}
        {dirty && !saved && <span className={s.unsaved}>● Unsaved changes</span>}
        {note && <span className={s.unsaved}>{note}</span>}
      </div>

      {/* Section Tabs */}
      <div className={s.tabs} role="tablist" aria-label="Website sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={activeTab === t.id}
            className={`${s.tab} ${activeTab === t.id ? s.tabActive : ""}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ======================== TAB 1: HERO ======================== */}
      {activeTab === "hero" && (
        <section className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <h2 className={s.sectionTitle}>Hero Banner &amp; Emblem</h2>
              <p className={s.sectionHint}>
                Top full-screen section with looping video background, Big Man Guns emblem, slogan, and main buttons.
              </p>
            </div>
          </div>

          <div className={s.item}>
            <div className={s.grid}>
              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label} htmlFor="hero-slogan">
                  Slogan Line
                </label>
                <input
                  id="hero-slogan"
                  className={s.input}
                  value={draft.hero.slogan}
                  onChange={(e) => patchHero({ slogan: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label} htmlFor="hero-p-label">
                  Primary Button Label
                </label>
                <input
                  id="hero-p-label"
                  className={s.input}
                  value={draft.hero.primary.label}
                  onChange={(e) =>
                    patchHero({ primary: { ...draft.hero.primary, label: e.target.value } })
                  }
                />
              </div>

              <div className={s.field}>
                <label className={s.label} htmlFor="hero-p-href">
                  Primary Button Link
                </label>
                <input
                  id="hero-p-href"
                  className={s.input}
                  value={draft.hero.primary.href}
                  onChange={(e) =>
                    patchHero({ primary: { ...draft.hero.primary, href: e.target.value } })
                  }
                />
              </div>

              <div className={s.field}>
                <label className={s.label} htmlFor="hero-s-label">
                  Secondary Button Label
                </label>
                <input
                  id="hero-s-label"
                  className={s.input}
                  value={draft.hero.secondary.label}
                  onChange={(e) =>
                    patchHero({ secondary: { ...draft.hero.secondary, label: e.target.value } })
                  }
                />
              </div>

              <div className={s.field}>
                <label className={s.label} htmlFor="hero-s-href">
                  Secondary Button Link
                </label>
                <input
                  id="hero-s-href"
                  className={s.input}
                  value={draft.hero.secondary.href}
                  onChange={(e) =>
                    patchHero({ secondary: { ...draft.hero.secondary, href: e.target.value } })
                  }
                />
              </div>

              <div className={s.field}>
                <label className={s.label} htmlFor="hero-emblem">
                  Emblem Image Path
                </label>
                <input
                  id="hero-emblem"
                  className={s.input}
                  value={draft.hero.emblem}
                  onChange={(e) => patchHero({ emblem: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label} htmlFor="hero-poster">
                  Fallback Poster Image
                </label>
                <input
                  id="hero-poster"
                  className={s.input}
                  value={draft.hero.poster}
                  onChange={(e) => patchHero({ poster: e.target.value })}
                />
              </div>

              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label} htmlFor="hero-overlay">
                  Background Darkness Overlay — {Math.round(draft.hero.overlay * 100)}%
                </label>
                <input
                  id="hero-overlay"
                  type="range"
                  min={0}
                  max={0.9}
                  step={0.01}
                  value={draft.hero.overlay}
                  onChange={(e) => patchHero({ overlay: Number(e.target.value) })}
                  style={{ width: "100%", accentColor: "#f5c842" }}
                />
              </div>

              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label}>Background Video Sequence (played in order)</label>
                {draft.hero.videos.map((v, i) => (
                  <div className={s.listRow} key={`film-${i}`}>
                    <span className={s.listNum}>{i + 1}</span>
                    <input
                      className={s.input}
                      value={v}
                      onChange={(e) => {
                        const videos = [...draft.hero.videos];
                        videos[i] = e.target.value;
                        patchHero({ videos });
                      }}
                    />
                    <button
                      type="button"
                      className={s.rowRemove}
                      disabled={draft.hero.videos.length <= 1}
                      onClick={() =>
                        patchHero({ videos: draft.hero.videos.filter((_, n) => n !== i) })
                      }
                      aria-label={`Remove video ${i + 1}`}
                    >
                      ×
                    </button>
                  </div>
                ))}
                <div className={s.listFoot}>
                  <button
                    type="button"
                    className={s.addBtn}
                    onClick={() => patchHero({ videos: [...draft.hero.videos, "/media/hero-seq-1.mp4"] })}
                  >
                    + Add Video Clip
                  </button>
                </div>
              </div>

              <div className={`${s.field} ${s.fieldWide}`}>
                <span className={s.label}>Emblem Preview</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={draft.hero.emblem}
                  alt="Hero emblem preview"
                  className={s.thumb}
                  style={{ objectFit: "contain", padding: 8 }}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ======================== TAB 2: PRODUCT ROWS ======================== */}
      {activeTab === "rows" && (
        <section className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <h2 className={s.sectionTitle}>Homepage Product Rows</h2>
              <p className={s.sectionHint}>
                Control “Hot Today” and additional product shelves shown under the Hero banner.
              </p>
            </div>
            <button type="button" className={`${s.btn} ${s.btnPrimary}`} onClick={addRow}>
              + Add Product Row
            </button>
          </div>

          <div className={s.list}>
            {draft.rows.map((row, i) => (
              <div className={s.item} key={row.id}>
                <div className={s.itemHead}>
                  <span className={s.itemBadge}>Row {i + 1}</span>
                  <p className={s.itemTitle}>{row.title || "(Untitled Row)"}</p>
                  <div className={s.itemActions}>
                    <button
                      type="button"
                      className={s.miniBtn}
                      onClick={() => moveRow(i, -1)}
                      disabled={i === 0}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className={s.miniBtn}
                      onClick={() => moveRow(i, 1)}
                      disabled={i === draft.rows.length - 1}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className={`${s.miniBtn} ${s.btnDanger}`}
                      onClick={() => removeRow(i)}
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <div className={s.grid}>
                  <div className={s.field}>
                    <label className={s.label}>Row Title</label>
                    <input
                      className={s.input}
                      value={row.title}
                      onChange={(e) => patchRow(i, { title: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Subtitle</label>
                    <input
                      className={s.input}
                      value={row.subtitle ?? ""}
                      onChange={(e) => patchRow(i, { subtitle: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Product Category</label>
                    <select
                      className={s.select}
                      value={row.family}
                      onChange={(e) =>
                        patchRow(i, { family: e.target.value as HomeRow["family"] })
                      }
                    >
                      {ROW_FAMILY_OPTIONS.map((f) => (
                        <option key={f} value={f}>
                          {f === "all" ? "Mixed — Across Everything" : FAMILY_LABELS[f]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Max Products (Grid Mode)</label>
                    <input
                      className={s.input}
                      type="number"
                      min={ROW_COUNT_MIN}
                      max={ROW_COUNT_MAX}
                      value={row.count}
                      onChange={(e) =>
                        patchRow(i, { count: Number(e.target.value) || ROW_COUNT_MIN })
                      }
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.check}>
                      <input
                        type="checkbox"
                        checked={row.visible}
                        onChange={(e) => patchRow(i, { visible: e.target.checked })}
                      />
                      Show this row on homepage
                    </label>
                  </div>

                  <div className={s.field}>
                    <label className={s.check}>
                      <input
                        type="checkbox"
                        checked={Boolean(row.marquee)}
                        onChange={(e) => patchRow(i, { marquee: e.target.checked })}
                      />
                      Continuous sliding marquee loop
                    </label>
                  </div>
                </div>
              </div>
            ))}

            {draft.rows.length === 0 && (
              <p className={s.empty}>No product rows configured.</p>
            )}
          </div>
        </section>
      )}

      {/* ======================== TAB 3: CATEGORY TILES ======================== */}
      {activeTab === "tiles" && (
        <section className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <h2 className={s.sectionTitle}>4 Category Photo Tiles</h2>
              <p className={s.sectionHint}>
                Edit the 2×2 grid of category showcase photos (Shooting, EDC, Storage, Self-Defence).
              </p>
            </div>
            <label className={s.check}>
              <input
                type="checkbox"
                checked={draft.tilesSection.visible}
                onChange={(e) => {
                  touch();
                  setDraft((d) => ({
                    ...d,
                    tilesSection: { ...d.tilesSection, visible: e.target.checked },
                  }));
                }}
              />
              Show Category Tiles section
            </label>
          </div>

          <div className={s.list}>
            {draft.tilesSection.tiles.map((tile, i) => (
              <div className={s.item} key={`tile-${i}`}>
                <div className={s.itemHead}>
                  <span className={s.itemBadge}>Tile {i + 1}</span>
                  <p className={s.itemTitle}>{tile.title || "Untitled Tile"}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tile.img} alt="" className={s.thumb} style={{ width: 64, height: 42 }} />
                </div>

                <div className={s.grid}>
                  <div className={s.field}>
                    <label className={s.label}>Title</label>
                    <input
                      className={s.input}
                      value={tile.title}
                      onChange={(e) => patchTile(i, { title: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Button Label</label>
                    <input
                      className={s.input}
                      value={tile.cta}
                      onChange={(e) => patchTile(i, { cta: e.target.value })}
                    />
                  </div>

                  <div className={`${s.field} ${s.fieldWide}`}>
                    <label className={s.label}>Short Description</label>
                    <input
                      className={s.input}
                      value={tile.sub}
                      onChange={(e) => patchTile(i, { sub: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Destination Link</label>
                    <input
                      className={s.input}
                      value={tile.href}
                      onChange={(e) => patchTile(i, { href: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Background Image Path</label>
                    <input
                      className={s.input}
                      value={tile.img}
                      onChange={(e) => patchTile(i, { img: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ======================== TAB 4: JOURNAL SECTION ======================== */}
      {activeTab === "journal" && (
        <section className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <h2 className={s.sectionTitle}>Journal Section Header</h2>
              <p className={s.sectionHint}>
                Edit the Journal intro heading and paragraph. Individual articles are managed in Journal &amp; Articles.
              </p>
            </div>
            <label className={s.check}>
              <input
                type="checkbox"
                checked={draft.journalSection.visible}
                onChange={(e) => patchJournal({ visible: e.target.checked })}
              />
              Show Journal section
            </label>
          </div>

          <div className={s.item}>
            <div className={s.grid}>
              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label}>Section Heading</label>
                <input
                  className={s.input}
                  value={draft.journalSection.title}
                  onChange={(e) => patchJournal({ title: e.target.value })}
                />
              </div>

              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label}>Intro Paragraph</label>
                <textarea
                  className={s.textarea}
                  value={draft.journalSection.lead}
                  onChange={(e) => patchJournal({ lead: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Explore Link Label</label>
                <input
                  className={s.input}
                  value={draft.journalSection.ctaLabel}
                  onChange={(e) => patchJournal({ ctaLabel: e.target.value })}
                />
              </div>

              <div className={s.field} style={{ justifyContent: "flex-end" }}>
                <Link href="/admin/blog" className={s.btn}>
                  Write or Edit Journal Articles →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ======================== TAB 5: SOCIAL & REELS ======================== */}
      {activeTab === "social" && (
        <section className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <h2 className={s.sectionTitle}>Social Media &amp; Video Reels Strip</h2>
              <p className={s.sectionHint}>
                Edit your Instagram &amp; YouTube handles (used in Navbar, Footer, and this strip) plus the 4 vertical video cards.
              </p>
            </div>
            <label className={s.check}>
              <input
                type="checkbox"
                checked={draft.socialReels.visible}
                onChange={(e) => patchSocial({ visible: e.target.checked })}
              />
              Show Social Reels section
            </label>
          </div>

          <div className={s.item} style={{ marginBottom: 20 }}>
            <div className={s.grid}>
              <div className={s.field}>
                <label className={s.label}>Eyebrow Text</label>
                <input
                  className={s.input}
                  value={draft.socialReels.eyebrow}
                  onChange={(e) => patchSocial({ eyebrow: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Section Heading</label>
                <input
                  className={s.input}
                  value={draft.socialReels.title}
                  onChange={(e) => patchSocial({ title: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Instagram Handle</label>
                <input
                  className={s.input}
                  value={draft.socialReels.instagramHandle}
                  onChange={(e) => patchSocial({ instagramHandle: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Instagram Profile URL</label>
                <input
                  className={s.input}
                  value={draft.socialReels.instagramUrl}
                  onChange={(e) => patchSocial({ instagramUrl: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>YouTube Handle</label>
                <input
                  className={s.input}
                  value={draft.socialReels.youtubeHandle}
                  onChange={(e) => patchSocial({ youtubeHandle: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>YouTube Channel URL</label>
                <input
                  className={s.input}
                  value={draft.socialReels.youtubeUrl}
                  onChange={(e) => patchSocial({ youtubeUrl: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className={s.sectionHead}>
            <h3 className={s.sectionTitle} style={{ fontSize: 18 }}>
              Reel / Short Video Cards ({draft.socialReels.reels.length})
            </h3>
            <button type="button" className={s.btn} onClick={addReel}>
              + Add Video Card
            </button>
          </div>

          <div className={s.list}>
            {draft.socialReels.reels.map((reel, i) => (
              <div className={s.item} key={reel.id}>
                <div className={s.itemHead}>
                  <span className={s.itemBadge}>Video {i + 1}</span>
                  <p className={s.itemTitle}>{reel.title || "Untitled Video"}</p>
                  <button
                    type="button"
                    className={`${s.miniBtn} ${s.btnDanger}`}
                    disabled={draft.socialReels.reels.length <= 1}
                    onClick={() => removeReel(i)}
                  >
                    ✕
                  </button>
                </div>

                <div className={s.grid}>
                  <div className={s.field}>
                    <label className={s.label}>Platform</label>
                    <select
                      className={s.select}
                      value={reel.platform}
                      onChange={(e) => {
                        const platform = e.target.value as "instagram" | "youtube";
                        patchReel(i, {
                          platform,
                          label: platform === "instagram" ? "Instagram Reel" : "YouTube Short",
                        });
                      }}
                    >
                      <option value="instagram">Instagram</option>
                      <option value="youtube">YouTube</option>
                    </select>
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Badge Text</label>
                    <input
                      className={s.input}
                      value={reel.label}
                      onChange={(e) => patchReel(i, { label: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Video Title / Caption</label>
                    <input
                      className={s.input}
                      value={reel.title}
                      onChange={(e) => patchReel(i, { title: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Reel / Short URL</label>
                    <input
                      className={s.input}
                      value={reel.href}
                      onChange={(e) => patchReel(i, { href: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>MP4 Video File Path</label>
                    <input
                      className={s.input}
                      value={reel.video}
                      onChange={(e) => patchReel(i, { video: e.target.value })}
                    />
                  </div>

                  <div className={s.field}>
                    <label className={s.label}>Poster / Thumbnail Image</label>
                    <input
                      className={s.input}
                      value={reel.poster}
                      onChange={(e) => patchReel(i, { poster: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ======================== TAB 6: CLOSING & CONTACT ======================== */}
      {activeTab === "closing" && (
        <section className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <h2 className={s.sectionTitle}>Closing Banner &amp; Store Contact Info</h2>
              <p className={s.sectionHint}>
                Edit the bottom CTA section plus phone, WhatsApp, email, and Sector 9C store address shown site-wide.
              </p>
            </div>
            <label className={s.check}>
              <input
                type="checkbox"
                checked={draft.closing.visible}
                onChange={(e) => patchClosing({ visible: e.target.checked })}
              />
              Show Closing CTA section
            </label>
          </div>

          <div className={s.item} style={{ marginBottom: 20 }}>
            <div className={s.itemHead}>
              <span className={s.itemBadge}>Closing Banner</span>
              <p className={s.itemTitle}>Bottom Call-To-Action Band</p>
            </div>
            <div className={s.grid}>
              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label}>Headline</label>
                <input
                  className={s.input}
                  value={draft.closing.title}
                  onChange={(e) => patchClosing({ title: e.target.value })}
                />
              </div>

              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label}>Subtitle</label>
                <input
                  className={s.input}
                  value={draft.closing.body}
                  onChange={(e) => patchClosing({ body: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Support Heading</label>
                <input
                  className={s.input}
                  value={draft.closing.trustTitle}
                  onChange={(e) => patchClosing({ trustTitle: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Support Copy</label>
                <input
                  className={s.input}
                  value={draft.closing.trustBody}
                  onChange={(e) => patchClosing({ trustBody: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Primary Button Label</label>
                <input
                  className={s.input}
                  value={draft.closing.primaryLabel}
                  onChange={(e) => patchClosing({ primaryLabel: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Primary Button Link</label>
                <input
                  className={s.input}
                  value={draft.closing.primaryHref}
                  onChange={(e) => patchClosing({ primaryHref: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Secondary Button Label</label>
                <input
                  className={s.input}
                  value={draft.closing.secondaryLabel}
                  onChange={(e) => patchClosing({ secondaryLabel: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Secondary Button Link</label>
                <input
                  className={s.input}
                  value={draft.closing.secondaryHref}
                  onChange={(e) => patchClosing({ secondaryHref: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className={s.item}>
            <div className={s.itemHead}>
              <span className={s.itemBadge}>Global Store Info</span>
              <p className={s.itemTitle}>Header, Footer &amp; Contact Details</p>
            </div>
            <div className={s.grid}>
              <div className={s.field}>
                <label className={s.label}>Brand Name</label>
                <input
                  className={s.input}
                  value={draft.brand.name}
                  onChange={(e) => patchBrand({ name: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Display Phone Number</label>
                <input
                  className={s.input}
                  value={draft.brand.phone}
                  onChange={(e) => patchBrand({ phone: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>WhatsApp Number (with country code, e.g. 919851900002)</label>
                <input
                  className={s.input}
                  value={draft.brand.whatsappNumber}
                  onChange={(e) => patchBrand({ whatsappNumber: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Contact Email</label>
                <input
                  className={s.input}
                  value={draft.brand.email}
                  onChange={(e) => patchBrand({ email: e.target.value })}
                />
              </div>

              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label}>Store Address</label>
                <input
                  className={s.input}
                  value={draft.brand.addressLine}
                  onChange={(e) => patchBrand({ addressLine: e.target.value })}
                />
              </div>

              <div className={s.field}>
                <label className={s.label}>Footer Tagline</label>
                <input
                  className={s.input}
                  value={draft.brand.tagline}
                  onChange={(e) => patchBrand({ tagline: e.target.value })}
                />
              </div>

              <div className={`${s.field} ${s.fieldWide}`}>
                <label className={s.label}>Footer Description Note</label>
                <textarea
                  className={s.textarea}
                  value={draft.brand.footerNote}
                  onChange={(e) => patchBrand({ footerNote: e.target.value })}
                />
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
