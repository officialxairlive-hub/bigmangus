"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { clearLeads, leadsToCsv, removeLead, useLeads } from "@/lib/leads";
import s from "@/styles/admin/admin.module.css";
import { formatStamp } from "@/lib/dates";

/**
 * Enquiries — product enquiries and contact enquiries in one list.
 *
 * Both kinds land here: pressing "Enquire Now" on a product records the
 * product and its reference, and submitting the form on /contact records the
 * name, contact and message. One inbox rather than two, because the client
 * answers both the same way.
 */

type Filter = "all" | "product" | "contact";

const when = (at: number): string => formatStamp(at);

export default function EnquiriesPage() {
  const leads = useLeads();
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return leads.filter((l) => {
      if (filter !== "all" && l.kind !== filter) return false;
      if (!needle) return true;
      return `${l.productName ?? ""} ${l.productId ?? ""} ${l.name ?? ""} ${
        l.contact ?? ""
      } ${l.message ?? ""} ${l.enquiryType ?? ""}`
        .toLowerCase()
        .includes(needle);
    });
  }, [leads, filter, q]);

  const products = leads.filter((l) => l.kind === "product").length;
  const contacts = leads.filter((l) => l.kind === "contact").length;

  /* Repeat enquiries are the interesting number: the same reference being
     asked about more than once is demand, and it is the reason to order more
     of it. */
  const mostAsked = useMemo(() => {
    const counts = new Map<string, { name: string; n: number }>();
    for (const l of leads) {
      if (l.kind !== "product" || !l.productId) continue;
      const cur = counts.get(l.productId);
      counts.set(l.productId, {
        name: l.productName ?? l.productId,
        n: (cur?.n ?? 0) + 1,
      });
    }
    return [...counts.entries()]
      .sort((a, b) => b[1].n - a[1].n)
      .slice(0, 3);
  }, [leads]);

  const exportCsv = () => {
    const blob = new Blob([leadsToCsv(shown)], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bmg-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <h1 className={s.pageTitle}>Enquiries</h1>
      <p className={s.pageLede}>
        Every enquiry raised in this browser — product enquiries from the store
        and contact enquiries from the contact form, in one list.
      </p>

      <div className={s.statRow}>
        <div className={s.stat}>
          <span className={s.statValue}>{leads.length}</span>
          <span className={s.statLabel}>Total logged</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>{products}</span>
          <span className={s.statLabel}>Product enquiries</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>{contacts}</span>
          <span className={s.statLabel}>Contact enquiries</span>
        </div>
        <div className={s.stat}>
          <span className={s.statValue}>
            {mostAsked[0] ? mostAsked[0][1].n : 0}
          </span>
          <span className={s.statLabel}>
            {mostAsked[0] ? `Most asked — ${mostAsked[0][1].name}` : "Most asked"}
          </span>
        </div>
      </div>

      <div className={s.toolbar}>
        <div className={s.chipRow} role="group" aria-label="Filter enquiries">
          <button
            type="button"
            className={`${s.chip} ${filter === "all" ? s.chipOn : ""}`}
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All <span className={s.chipCount}>{leads.length}</span>
          </button>
          <button
            type="button"
            className={`${s.chip} ${filter === "product" ? s.chipOn : ""}`}
            aria-pressed={filter === "product"}
            onClick={() => setFilter("product")}
          >
            Product <span className={s.chipCount}>{products}</span>
          </button>
          <button
            type="button"
            className={`${s.chip} ${filter === "contact" ? s.chipOn : ""}`}
            aria-pressed={filter === "contact"}
            onClick={() => setFilter("contact")}
          >
            Contact <span className={s.chipCount}>{contacts}</span>
          </button>
        </div>

        <div className={s.toolbarEnd}>
          <input
            type="search"
            className={s.input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search enquiries"
            aria-label="Search enquiries"
          />
          <button
            type="button"
            className={s.btnGhost}
            onClick={exportCsv}
            disabled={shown.length === 0}
          >
            Export CSV
          </button>
          <button
            type="button"
            className={s.btnDanger}
            onClick={() => {
              if (window.confirm(`Delete all ${leads.length} logged enquiries?`))
                clearLeads();
            }}
            disabled={leads.length === 0}
          >
            Clear
          </button>
        </div>
      </div>

      <div className={s.tableWrap}>
        <table className={s.table}>
          <thead>
            <tr>
              <th scope="col">When</th>
              <th scope="col">Type</th>
              <th scope="col">Product</th>
              <th scope="col">Name</th>
              <th scope="col">Contact</th>
              <th scope="col">Message</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {shown.map((l) => (
              <tr key={l.id}>
                <td className={s.cellMuted}>{when(l.at)}</td>
                <td>
                  <span
                    className={l.kind === "contact" ? s.badge : s.badgeQuiet}
                  >
                    {l.kind === "contact" ? "Contact" : "Product"}
                  </span>
                </td>
                <td>
                  {l.productId ? (
                    <Link className={s.rowLink} href={`/store/${l.productId}`}>
                      {l.productName ?? l.productId}
                    </Link>
                  ) : (
                    <span className={s.cellEmpty}>—</span>
                  )}
                </td>
                <td>{l.name || <span className={s.cellEmpty}>—</span>}</td>
                <td className={s.cellMuted}>
                  {l.contact || <span className={s.cellEmpty}>—</span>}
                </td>
                <td className={s.cellMessage}>
                  {l.message ? (
                    l.message
                  ) : l.enquiryType ? (
                    <span className={s.cellMuted}>{l.enquiryType}</span>
                  ) : (
                    <span className={s.cellEmpty}>—</span>
                  )}
                </td>
                <td>
                  <button
                    type="button"
                    className={s.rowDelete}
                    onClick={() => removeLead(l.id)}
                    aria-label="Remove this enquiry"
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={7} className={s.cellEmpty}>
                  {leads.length === 0
                    ? "No enquiries logged in this browser yet. They appear here as soon as someone presses Enquire Now or sends the contact form."
                    : "Nothing matches that filter."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {mostAsked.length > 1 && (
        <div className={s.notice}>
          <p className={s.noticeTitle}>Most enquired-about</p>
          <p className={s.noticeBody}>
            {mostAsked
              .map(([, v]) => `${v.name} (${v.n})`)
              .join(" · ")}
          </p>
        </div>
      )}

      <div className={s.notice}>
        <p className={s.noticeTitle}>
          Read this before you trust the numbers.
        </p>
        <p className={s.noticeBody}>
          The enquiry log is stored in this browser only — there is no server
          database wired yet. So it records enquiries raised{" "}
          <strong>on this machine</strong>, and cannot see an enquiry sent from
          a customer&apos;s phone. The WhatsApp message always reaches you
          regardless; this list is a convenience, not the source of truth.
          Moving it to the database is one file
          (<code className={s.code}>lib/leads.ts</code>) plus a route handler.
        </p>
      </div>
    </div>
  );
}