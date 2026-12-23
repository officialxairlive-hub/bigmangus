"use client";

import { useState } from "react";
import EnquireButton from "@/components/EnquireButton";
import { CallIcon, PhoneIcon } from "@/components/icons";
import type { ProductVariantGroup } from "@/lib/products";
import { BRAND } from "@/lib/site";
import s from "@/styles/storefront.module.css";
import v from "@/styles/variants.module.css";

interface Props {
  id: string;
  refCode: string;
  name: string;
  variants?: ProductVariantGroup[];
}

export default function ProductActionsWithVariants({
  id,
  refCode,
  name,
  variants,
}: Props) {
  const initial: Record<string, string> = {};
  (variants || []).forEach((g) => {
    if (g.options.length > 0) initial[g.name] = g.options[0].label;
  });

  const [selected, setSelected] = useState<Record<string, string>>(initial);

  const optionsSummary = (variants || [])
    .filter((g) => selected[g.name])
    .map((g) => `${g.name}: ${selected[g.name]}`)
    .join(", ");

  return (
    <>
      {variants && variants.length > 0 && (
        <div className={v.groups}>
          {variants.map((group) => (
            <div key={group.name} className={v.group}>
              <div className={v.labelRow}>
                <span>{group.name}:</span>
                <span className={v.selected}>{selected[group.name]}</span>
              </div>
              <div className={v.options} role="radiogroup" aria-label={group.name}>
                {group.options.map((opt) => {
                  const isActive = selected[group.name] === opt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`${v.option} ${isActive ? v.optionActive : ""}`}
                      onClick={() =>
                        setSelected((prev) => ({ ...prev, [group.name]: opt.label }))
                      }
                    >
                      {opt.swatch && (
                        <span
                          className={v.swatch}
                          style={{ backgroundColor: opt.swatch }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={s.pdpActions}>
        <EnquireButton id={refCode} name={name} optionsSummary={optionsSummary || undefined} />
        <a className={s.pdpCall} href={BRAND.phoneHref}>
          <CallIcon className={s.pdpCallGlyph} />
          Call {BRAND.phone}
        </a>
      </div>

      <p className={s.pdpHandoff}>
        Pressing the button opens WhatsApp with{" "}
        <strong>
          Ref {refCode}
          {optionsSummary ? ` (${optionsSummary})` : ""}
        </strong>{" "}
        already written into the message, so we know exactly which piece you mean.
      </p>

      {/* Sticky mobile bottom Buy / Enquire bar */}
      <div className={v.stickyBar} role="region" aria-label="Quick enquire bar">
        <div className={v.stickyMeta}>
          <span className={v.stickyLabel}>
            {optionsSummary ? "Selected" : "Pricing"}
          </span>
          <span className={v.stickyValue}>
            {optionsSummary || "On Enquiry"}
          </span>
        </div>
        <a
          className={v.stickyCall}
          href={BRAND.phoneHref}
          aria-label={`Call ${BRAND.phone}`}
        >
          <PhoneIcon width={20} height={20} />
        </a>
        <EnquireButton
          id={refCode}
          name={name}
          optionsSummary={optionsSummary || undefined}
          className={v.stickyEnquire}
        />
      </div>
    </>
  );
}
