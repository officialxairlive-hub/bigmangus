"use client";

import { useState } from "react";
import { addLead } from "@/lib/leads";
import { BRAND } from "@/lib/site";
import s from "@/styles/page.module.css";

const TYPES = ["Product", "Order", "Training", "General"];

/**
 * Enquiry form.
 *
 * There is no backend to post to yet, so rather than shipping a button that
 * silently does nothing, this composes the enquiry and hands it to the
 * visitor's own mail client. Real, and honest about what it does. Swap the
 * submit handler for a POST when an endpoint exists.
 */
export default function EnquiryForm() {
  const [handedOff, setHandedOff] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);

    /* Log it before handing off, so the enquiry is visible in the admin even
       if the visitor never presses send in their mail client. */
    addLead({
      kind: "contact",
      name: String(f.get("name") ?? ""),
      contact: String(f.get("contact") ?? ""),
      enquiryType: String(f.get("type") ?? "General"),
      message: String(f.get("message") ?? ""),
    });

    const subject = `Enquiry — ${String(f.get("type") ?? "General")}`;
    const body = [
      `Name: ${String(f.get("name") ?? "")}`,
      `Contact: ${String(f.get("contact") ?? "")}`,
      `Enquiry type: ${String(f.get("type") ?? "General")}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");

    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setHandedOff(true);
  };

  return (
    <form className={s.form} onSubmit={onSubmit}>
      <div className={s.field}>
        <label className={s.fieldLabel} htmlFor="enq-name">
          Name
        </label>
        <input
          className={s.input}
          id="enq-name"
          name="name"
          type="text"
          required
          autoComplete="name"
        />
      </div>

      <div className={s.field}>
        <label className={s.fieldLabel} htmlFor="enq-contact">
          Phone or email
        </label>
        <input
          className={s.input}
          id="enq-contact"
          name="contact"
          type="text"
          required
          autoComplete="email"
        />
      </div>

      <div className={`${s.field} ${s.fieldWide}`}>
        <label className={s.fieldLabel} htmlFor="enq-type">
          Enquiry type
        </label>
        <select className={s.input} id="enq-type" name="type" defaultValue="Product">
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className={`${s.field} ${s.fieldWide}`}>
        <label className={s.fieldLabel} htmlFor="enq-message">
          Message
        </label>
        <textarea
          className={s.textarea}
          id="enq-message"
          name="message"
          required
          placeholder="Tell us what you're looking for and how we can help."
        />
      </div>

      <p className={s.formNote}>
        Please don&apos;t include sensitive personal or payment information in
        the message.
      </p>

      <div className={s.formFoot}>
        <button className={s.submit} type="submit">
          Send Enquiry
        </button>
        <p className={s.formHint} aria-live="polite">
          {handedOff
            ? "Your email app should have opened with the enquiry ready to send."
            : `Opens your email app, addressed to ${BRAND.email}.`}
        </p>
      </div>
    </form>
  );
}
