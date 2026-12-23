"use client";

import { WhatsAppIcon } from "@/components/icons";
import { enquiryLink } from "@/lib/enquiry";
import { addLead } from "@/lib/leads";
import s from "@/styles/enquire.module.css";

type Props = {
  /** The product's stable id — this is what ends up in the message. */
  id: string;
  name: string;
  /** Optional selected variant summary (e.g. "Caliber: .45" or "Color: Black"). */
  optionsSummary?: string;
  /** `solid` on the card, `ghost` where a solid button would shout. */
  variant?: "solid" | "ghost" | "compact";
  className?: string;
};

/**
 * The only call to action on a product.
 *
 * It is a real anchor to wa.me rather than a script that opens a window, so it
 * works with JS off, can be long-pressed or right-clicked to copy the link,
 * and shows the destination in the status bar before it is clicked. WhatsApp
 * is the client's channel — the message arrives on the number in BRAND.phone
 * with the product id already in it, so nobody has to ask "which one?".
 */
export default function EnquireButton({
  id,
  name,
  optionsSummary,
  variant = "solid",
  className,
}: Props) {
  const cls = [s.btn, s[variant], className].filter(Boolean).join(" ");
  return (
    <a
      className={cls}
      href={enquiryLink(name, id, optionsSummary)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire on WhatsApp about ${name}${optionsSummary ? ` (${optionsSummary})` : ""}`}
      /* The one thing the handler does is note the enquiry in the admin log.
         It cannot block or delay the navigation: addLead swallows its own
         storage errors and the anchor's default behaviour is left alone. */
      onClick={() => {
        addLead({
          kind: "product",
          productId: id,
          productName: optionsSummary ? `${name} — ${optionsSummary}` : name,
        });
      }}
    >
      <WhatsAppIcon className={s.glyph} />
      Enquire Now
    </a>
  );
}
