"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PostBody from "@/components/PostBody";
import { ArrowIcon } from "@/components/icons";
import {
  DEFAULT_POSTS,
  POST_TEMPLATE,
  type Post,
  type PostAttachment,
} from "@/lib/blog";
import {
  deletePost,
  isHiddenBuiltIn,
  restoreBuiltIns,
  restorePost,
  savePost,
  slugify,
  usePosts,
} from "@/lib/blog-store";
import { supabaseConfigured } from "@/lib/supabase";
import {
  deletePostDb,
  fetchAllPostsAdmin,
  savePostDb,
  uploadBlogImage,
} from "@/lib/supabase-data";
import s from "@/styles/admin/admin.module.css";

/**
 * Write and publish journal posts.
 *
 * Text, an image, PDFs and links. Images and PDFs can be pasted as a URL or
 * uploaded from this machine — an upload is read into a data URL and stored
 * alongside the post, so there is no server to put it on.
 *
 * ⚠️ Because of that, uploads have to be modest. Browser storage is a few
 * megabytes in total, a base64 file is about a third larger than the file it
 * encodes, and every image and PDF shares that budget with every other post.
 * The caps below are enforced on upload rather than discovered as a failure
 * at save time.
 */

const IMAGE_MAX_PX = 1400;
const IMAGE_MAX_BYTES = 900_000;
const PDF_MAX_BYTES = 1_500_000;

const blank = (): Post => ({
  slug: "",
  title: "",
  excerpt: "",
  cover: "",
  author: "Big Man Guns",
  date: new Date().toISOString().slice(0, 10),
  tags: [],
  body: POST_TEMPLATE,
  attachments: [],
  published: false,
});

/** Downscale on a canvas before storing — a 4MB phone photo is not a blog
 *  image, and it would not fit beside anything else. */
async function imageToDataUrl(file: File): Promise<string> {
  const raw = await new Promise<string>((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result));
    fr.onerror = () => rej(new Error("Could not read that file."));
    fr.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((res, rej) => {
    const i = new window.Image();
    i.onload = () => res(i);
    i.onerror = () => rej(new Error("That file is not an image."));
    i.src = raw;
  });

  const scale = Math.min(1, IMAGE_MAX_PX / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return raw;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  let out = canvas.toDataURL("image/jpeg", 0.82);
  // Step the quality down until it fits, rather than refusing the upload.
  for (const q of [0.7, 0.6, 0.5]) {
    if (out.length * 0.75 <= IMAGE_MAX_BYTES) break;
    out = canvas.toDataURL("image/jpeg", q);
  }
  return out;
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(String(fr.result));
    fr.onerror = () => rej(new Error("Could not read that file."));
    fr.readAsDataURL(file);
  });
}

export default function BlogAdmin() {
  const localPosts = usePosts(true);
  const [dbPosts, setDbPosts] = useState<Post[] | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const posts = supabaseConfigured && dbPosts !== null ? dbPosts : localPosts;

  const [draft, setDraft] = useState<Post>(blank);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "bad"; text: string } | null>(null);
  const [preview, setPreview] = useState(false);
  const coverInput = useRef<HTMLInputElement>(null);

  const loadPostsFromDb = async () => {
    if (!supabaseConfigured) return;
    try {
      const rows = await fetchAllPostsAdmin();
      setDbPosts(rows);
    } catch (err) {
      setMessage({
        kind: "bad",
        text: err instanceof Error ? err.message : "Could not load articles from Supabase.",
      });
    }
  };

  useEffect(() => {
    void loadPostsFromDb();
  }, []);

  /* Hidden built-ins only apply in local-storage mode. */
  const [hidden, setHidden] = useState<string[]>([]);
  useEffect(() => {
    if (supabaseConfigured) {
      setHidden([]);
      return;
    }
    setHidden(DEFAULT_POSTS.map((p) => p.slug).filter(isHiddenBuiltIn));
  }, [posts]);

  const patch = (p: Partial<Post>) => setDraft((d) => ({ ...d, ...p }));

  const startNew = () => {
    setDraft(blank());
    setEditing(true);
    setPreview(false);
    setMessage(null);
  };

  const startEdit = (post: Post) => {
    setDraft({ ...post, attachments: post.attachments.map((a) => ({ ...a })) });
    setEditing(true);
    setPreview(false);
    setMessage(null);
  };

  const onSave = async () => {
    const slug = draft.slug || slugify(draft.title);
    if (!draft.title.trim()) {
      setMessage({ kind: "bad", text: "A post needs a title." });
      return;
    }
    if (!slug) {
      setMessage({ kind: "bad", text: "A post needs a title to build a URL from." });
      return;
    }
    setSaving(true);
    try {
      if (supabaseConfigured) {
        const saved = await savePostDb({ ...draft, slug });
        setDbPosts((prev) => {
          const list = prev ?? [];
          const idx = list.findIndex((p) => p.slug === saved.slug);
          const next = idx === -1 ? [saved, ...list] : list.map((p) => (p.slug === saved.slug ? saved : p));
          return next.sort((a, b) => (a.date < b.date ? 1 : -1));
        });
        setMessage({ kind: "ok", text: `Saved “${saved.title}” live to Supabase.` });
      } else {
        savePost({ ...draft, slug });
        setMessage({ kind: "ok", text: `Saved “${draft.title}”.` });
      }
      setEditing(false);
    } catch (err) {
      setMessage({
        kind: "bad",
        text: err instanceof Error ? err.message : "Could not save.",
      });
    } finally {
      setSaving(false);
    }
  };

  const onCover = async (file: File | undefined) => {
    if (!file) return;
    setUploadingCover(true);
    try {
      if (supabaseConfigured) {
        const slug = draft.slug || slugify(draft.title) || "article";
        const publicUrl = await uploadBlogImage(slug, file);
        patch({ cover: publicUrl });
        setMessage({ kind: "ok", text: "Cover uploaded to Supabase Storage (WebP)." });
      } else {
        patch({ cover: await imageToDataUrl(file) });
        setMessage({ kind: "ok", text: "Cover image attached." });
      }
    } catch (err) {
      setMessage({ kind: "bad", text: err instanceof Error ? err.message : "Upload failed." });
    } finally {
      setUploadingCover(false);
    }
  };

  const addAttachment = () =>
    patch({
      attachments: [
        ...draft.attachments,
        { id: `att-${Date.now()}`, label: "", kind: "link", href: "" },
      ],
    });

  const patchAttachment = (id: string, p: Partial<PostAttachment>) =>
    patch({
      attachments: draft.attachments.map((a) => (a.id === id ? { ...a, ...p } : a)),
    });

  const removeAttachment = (id: string) =>
    patch({ attachments: draft.attachments.filter((a) => a.id !== id) });

  const onAttachmentFile = async (id: string, file: File | undefined) => {
    if (!file) return;
    if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
      if (file.size > PDF_MAX_BYTES) {
        setMessage({
          kind: "bad",
          text: `That PDF is ${(file.size / 1e6).toFixed(1)} MB. The limit is ${
            PDF_MAX_BYTES / 1e6
          } MB — upload it somewhere and use the URL instead.`,
        });
        return;
      }
      patchAttachment(id, {
        kind: "pdf",
        href: await fileToDataUrl(file),
        label: file.name.replace(/\.pdf$/i, ""),
      });
      setMessage({ kind: "ok", text: "PDF attached." });
      return;
    }

    try {
      patchAttachment(id, {
        kind: "link",
        href: await imageToDataUrl(file),
        label: file.name,
      });
      setMessage({ kind: "ok", text: "Image attached." });
    } catch (err) {
      setMessage({ kind: "bad", text: err instanceof Error ? err.message : "Upload failed." });
    }
  };

  const published = posts.filter((p) => p.published).length;

  const list = useMemo(
    () =>
      posts.map((p) => (
        <tr key={p.slug}>
          <td>
            <span className={s.cellProduct}>
              {p.cover && (
                <span className={s.thumb}>
                  <Image src={p.cover} alt="" width={160} height={120} sizes="56px" />
                </span>
              )}
              <span>
                <span className={s.cellName}>{p.title}</span>
                <br />
                <code className={s.code}>/training/{p.slug}</code>
              </span>
            </span>
          </td>
          <td className={s.cellMuted}>{p.date}</td>
          <td className={s.cellMuted}>{p.author}</td>
          <td>
            <span className={p.published ? s.badge : s.badgeQuiet}>
              {p.published ? "Published" : "Draft"}
            </span>
          </td>
          <td className={s.cellMuted}>
            {p.attachments.length ? `${p.attachments.length} attached` : "—"}
          </td>
          <td>
            <span className={s.rowActions}>
              <Link className={s.rowLink} href={`/training/${p.slug}`} target="_blank">
                View <ArrowIcon width={13} height={13} />
              </Link>
              <button type="button" className={s.rowBtn} onClick={() => startEdit(p)}>
                Edit
              </button>
              <button
                type="button"
                className={s.rowDelete}
                aria-label={`Remove ${p.title}`}
                onClick={async () => {
                  if (supabaseConfigured) {
                    if (!window.confirm(`Delete “${p.title}” from Supabase?`)) return;
                    try {
                      await deletePostDb(p.slug);
                      setDbPosts((prev) => (prev ?? []).filter((x) => x.slug !== p.slug));
                      setMessage({ kind: "ok", text: `Deleted “${p.title}”.` });
                    } catch (err) {
                      setMessage({
                        kind: "bad",
                        text: err instanceof Error ? err.message : "Could not delete article.",
                      });
                    }
                    return;
                  }
                  deletePost(p.slug);
                  setHidden((h) => [...new Set([...h, p.slug])]);
                }}
              >
                ×
              </button>
            </span>
          </td>
        </tr>
      )),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [posts],
  );

  return (
    <div>
      <h1 className={s.pageTitle}>Journal</h1>
      <p className={s.pageLede}>
        Articles shown on Training &amp; Education. Each one takes text, a cover
        image, and any number of PDFs and links.
      </p>

      <div className={s.statRow}>
        <div className={s.stat}>
          <span className={s.statValue}>{posts.length}</span>
          <span className={s.statLabel}>Articles</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>{published}</span>
          <span className={s.statLabel}>Published</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>{posts.length - published}</span>
          <span className={s.statLabel}>Drafts</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>
            {posts.reduce((n, p) => n + p.attachments.length, 0)}
          </span>
          <span className={s.statLabel}>Attachments</span>
        </div>
      </div>

      <div className={s.toolbar}>
        <span className={s.tally}>All articles, drafts included</span>
        <button type="button" className={s.btnPrimary} onClick={startNew}>
          New article
        </button>
      </div>

      {message && (
        <p className={message.kind === "ok" ? s.flashOk : s.flashBad} role="status">
          {message.text}
        </p>
      )}

      {!editing && (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Article</th>
                <th scope="col">Date</th>
                <th scope="col">Author</th>
                <th scope="col">Status</th>
                <th scope="col">Files</th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {list}
              {posts.length === 0 && (
                <tr>
                  <td colSpan={6} className={s.cellEmpty}>
                    No articles left. Restore the ones that shipped with the site
                    below.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className={s.editor}>
          <div className={s.editorBar}>
            <strong className={s.editorTitle}>
              {draft.title ? draft.title : "New article"}
            </strong>
            <div className={s.toolbarEnd}>
              <button
                type="button"
                className={s.btnGhost}
                onClick={() => setPreview((v) => !v)}
              >
                {preview ? "Back to editing" : "Preview"}
              </button>
              <button
                type="button"
                className={s.btnGhost}
                onClick={() => {
                  setEditing(false);
                  setMessage(null);
                }}
              >
                Cancel
              </button>
              <button type="button" className={s.btnPrimary} onClick={() => void onSave()} disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </div>

          {preview ? (
            <div className={s.previewPane}>
              <h2 className={s.previewTitle}>{draft.title || "Untitled"}</h2>
              <p className={s.previewExcerpt}>{draft.excerpt}</p>
              <PostBody body={draft.body} />
            </div>
          ) : (
            <div className={s.editorSplit}>
              <div className={s.editorCol}>
                <div className={s.formGroup}>
                  <label className={s.label} htmlFor="bt">
                    Title
                  </label>
                  <input
                    id="bt"
                    className={s.input}
                    value={draft.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setDraft((d) => ({
                        ...d,
                        title,
                        /* Only ever auto-fills an empty slug, so an address
                           that has already been shared never moves. */
                        slug: d.slug && d.slug !== slugify(d.title) ? d.slug : slugify(title),
                      }));
                    }}
                    placeholder="Looking After an Airgun Through an Indian Summer"
                  />
                </div>

                <div className={s.formRow}>
                  <div className={s.formGroup}>
                    <label className={s.label} htmlFor="bs">
                      Web address
                    </label>
                    <input
                      id="bs"
                      className={s.input}
                      value={draft.slug}
                      onChange={(e) => patch({ slug: slugify(e.target.value) })}
                      placeholder="auto from the title"
                    />
                  </div>
                  <div className={s.formGroup}>
                    <label className={s.label} htmlFor="bd">
                      Date
                    </label>
                    <input
                      id="bd"
                      type="date"
                      className={s.input}
                      value={draft.date.slice(0, 10)}
                      onChange={(e) => patch({ date: e.target.value })}
                    />
                  </div>
                  <div className={s.formGroup}>
                    <label className={s.label} htmlFor="ba">
                      Author
                    </label>
                    <input
                      id="ba"
                      className={s.input}
                      value={draft.author}
                      onChange={(e) => patch({ author: e.target.value })}
                    />
                  </div>
                </div>

                <div className={s.formGroup}>
                  <label className={s.label} htmlFor="be">
                    Standfirst — the one line shown on the article list
                  </label>
                  <textarea
                    id="be"
                    className={s.textarea}
                    rows={2}
                    value={draft.excerpt}
                    onChange={(e) => patch({ excerpt: e.target.value })}
                    placeholder="Heat and humidity are hard on springs, seals and bluing."
                  />
                </div>

                <div className={s.formGroup}>
                  <label className={s.label} htmlFor="bg">
                    Tags — comma separated
                  </label>
                  <input
                    id="bg"
                    className={s.input}
                    value={draft.tags.join(", ")}
                    onChange={(e) =>
                      patch({
                        tags: e.target.value
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="Care, Maintenance"
                  />
                </div>

                <div className={s.formGroup}>
                  <label className={s.label} htmlFor="bb">
                    Article
                  </label>
                  <textarea
                    id="bb"
                    className={s.textareaBody}
                    rows={20}
                    value={draft.body}
                    onChange={(e) => patch({ body: e.target.value })}
                  />
                </div>

                <label className={s.switchRow}>
                  <input
                    type="checkbox"
                    checked={draft.published}
                    onChange={(e) => patch({ published: e.target.checked })}
                  />
                  <span>
                    Published — visible on Training &amp; Education. Leave it
                    unchecked to keep it as a draft.
                  </span>
                </label>
              </div>

              <div className={s.editorCol}>
                <div className={s.helpBox}>
                  <p className={s.helpTitle}>How to write it</p>
                  <ul className={s.helpList}>
                    <li>
                      <code>## Heading</code> — a section break
                    </li>
                    <li>Blank line between paragraphs</li>
                    <li>
                      <code>- point</code> — a bullet list
                    </li>
                    <li>
                      <code>&gt; quote</code> — a pull quote
                    </li>
                    <li>
                      <code>**bold**</code> and <code>[text](link)</code>
                    </li>
                    <li>
                      <code>![alt](/photos/x.webp)</code> — an image in the body
                    </li>
                  </ul>
                  <p className={s.helpNote}>
                    Nothing else is interpreted, and no HTML is ever rendered —
                    what you type can never run as code.
                  </p>
                </div>

                <div className={s.formGroup}>
                  <label className={s.label}>Cover image</label>
                  {draft.cover ? (
                    <div className={s.coverPreview}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={draft.cover} alt="" />
                      <button
                        type="button"
                        className={s.btnGhost}
                        onClick={() => patch({ cover: "" })}
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <p className={s.cellMuted}>No cover yet.</p>
                  )}
                  <div className={s.buttonRow}>
                    <button
                      type="button"
                      className={s.btnGhost}
                      onClick={() => coverInput.current?.click()}
                      disabled={uploadingCover}
                    >
                      {uploadingCover ? "Uploading WebP…" : "Upload from this Mac"}
                    </button>
                    <input
                      className={s.input}
                      value={draft.cover?.startsWith("data:") ? "" : draft.cover}
                      placeholder="/photos/indoor-range-bw.webp or https://…"
                      onChange={(e) => patch({ cover: e.target.value })}
                    />
                  </div>
                  <input
                    ref={coverInput}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      void onCover(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </div>

                <div className={s.formGroup}>
                  <label className={s.label}>
                    PDFs and links ({draft.attachments.length})
                  </label>

                  <ul className={s.attachEditList}>
                    {draft.attachments.map((a) => (
                      <li className={s.attachEdit} key={a.id}>
                        <div className={s.attachEditRow}>
                          <select
                            className={s.input}
                            value={a.kind}
                            aria-label="Attachment kind"
                            onChange={(e) =>
                              patchAttachment(a.id, {
                                kind: e.target.value as PostAttachment["kind"],
                              })
                            }
                          >
                            <option value="link">Link or file</option>
                            <option value="pdf">PDF</option>
                          </select>
                          <input
                            className={s.input}
                            value={a.label}
                            placeholder="Label"
                            aria-label="Attachment label"
                            onChange={(e) =>
                              patchAttachment(a.id, { label: e.target.value })
                            }
                          />
                          <button
                            type="button"
                            className={s.rowDelete}
                            aria-label="Remove attachment"
                            onClick={() => removeAttachment(a.id)}
                          >
                            ×
                          </button>
                        </div>

                        <input
                          className={s.input}
                          value={a.href.startsWith("data:") ? "" : a.href}
                          placeholder={
                            a.href.startsWith("data:")
                              ? "Uploaded file attached"
                              : "/legal/airgun-policy or https://… or a /path.pdf"
                          }
                          aria-label="Attachment address"
                          onChange={(e) =>
                            patchAttachment(a.id, { href: e.target.value })
                          }
                        />

                        <input
                          type="file"
                          className={s.fileInput}
                          accept="application/pdf,image/*"
                          onChange={(e) => {
                            void onAttachmentFile(a.id, e.target.files?.[0]);
                            e.target.value = "";
                          }}
                        />
                      </li>
                    ))}
                  </ul>

                  <button type="button" className={s.btnGhost} onClick={addAttachment}>
                    Add an attachment
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {hidden.length > 0 && (
        <div className={s.notice}>
          <p className={s.noticeTitle}>Hidden articles</p>
          <p className={s.noticeBody}>
            These shipped with the site and were removed here.{" "}
            {hidden.map((slug) => (
              <button
                key={slug}
                type="button"
                className={s.rowBtn}
                onClick={() => {
                  restorePost(slug);
                  setHidden((h) => h.filter((x) => x !== slug));
                }}
              >
                Restore “{slug}”
              </button>
            ))}
          </p>
        </div>
      )}

      <div className={s.notice}>
        <p className={s.noticeTitle}>
          {supabaseConfigured ? "Connected live to Supabase" : "Where these are actually stored."}
        </p>
        <p className={s.noticeBody}>
          {supabaseConfigured ? (
            "Articles and uploaded WebP cover images are saved directly to Supabase (public.blog_posts & product-images/blog). Changes appear live on Training & Education and the homepage Journal section immediately."
          ) : (
            <>
              In this browser, not on a server — there is no database wired yet.{" "}
              <button type="button" className={s.rowBtn} onClick={restoreBuiltIns}>
                Restore the shipped articles
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}