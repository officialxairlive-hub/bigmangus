"use client";

import { useEffect, useState } from "react";

/**
 * Enquiries: the record of what people asked about.
 *
 * Two things land here — a product enquiry (someone pressed "Enquire Now" on a
 * card) and a contact enquiry (someone filled in the form on /contact). Both
 * are the same shape so the admin has one list to read, not two.
 *
 * ⚠️ Storage is localStorage, exactly like lib/home-store.ts, and for the same
 * reason: there is no backend wired. `.env.local` holds a Vercel OIDC token and
 * `lib/supabase.ts` falls back to a placeholder anon key. So this log is
 * per-browser: it records what was enquired about *in this browser*, and does
 * not see enquiries raised on anyone else's machine.
 *
 * That is a real limitation and the admin page says so plainly rather than
 * implying a live inbox. The record is still worth having — it is the shape a
 * real table will take, so moving to Supabase is this file plus a route
 * handler, and nothing else has to change.
 */

export type LeadKind = "product" | "contact";

export type Lead = {
  id: string;
  kind: LeadKind;
  /** Epoch milliseconds. */
  at: number;
  /* product enquiries */
  productId?: string;
  productName?: string;
  /* contact enquiries */
  name?: string;
  contact?: string;
  enquiryType?: string;
  message?: string;
};

const KEY = "bmg:leads:v1";
const EVENT = "bmg:leads-change";

/** A browser-local log should not grow without bound. */
const MAX = 300;

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `l_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

export function readLeads(): Lead[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Anything without an id or a timestamp is not a record we can show.
    return parsed.filter(
      (l): l is Lead =>
        Boolean(l) && typeof l.id === "string" && typeof l.at === "number",
    );
  } catch {
    return [];
  }
}

function commit(leads: Lead[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(leads.slice(0, MAX)));
  } catch {
    /* Quota or a private-mode refusal. Losing a log entry must never break
       the enquiry itself, which has already been handed to WhatsApp. */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Newest first. Returns the stored record. */
export function addLead(
  lead: Omit<Lead, "id" | "at"> & { at?: number },
): Lead {
  const record: Lead = {
    ...lead,
    id: uid(),
    at: lead.at ?? Date.now(),
  };
  commit([record, ...readLeads()]);
  return record;
}

export function removeLead(id: string): void {
  commit(readLeads().filter((l) => l.id !== id));
}

export function clearLeads(): void {
  commit([]);
}

export function useLeads(): Lead[] {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    setLeads(readLeads());
    const sync = () => setLeads(readLeads());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return leads;
}

/** Spreadsheet-safe: quote every field, escape embedded quotes. */
function cell(v: unknown): string {
  return `"${String(v ?? "").replace(/"/g, '""')}"`;
}

export function leadsToCsv(leads: Lead[]): string {
  const head = [
    "when",
    "kind",
    "product_id",
    "product_name",
    "name",
    "contact",
    "enquiry_type",
    "message",
  ];
  const rows = leads.map((l) =>
    [
      new Date(l.at).toISOString(),
      l.kind,
      l.productId,
      l.productName,
      l.name,
      l.contact,
      l.enquiryType,
      l.message,
    ]
      .map(cell)
      .join(","),
  );
  return [head.map(cell).join(","), ...rows].join("\r\n");
}
