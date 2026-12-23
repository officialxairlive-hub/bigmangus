import { BRAND } from "./site";

/**
 * Every product action on this site is an enquiry, not a checkout — so the
 * store never has to show a price.
 *
 * The number is derived from BRAND.phone rather than typed a second time, so
 * correcting the phone number in one place corrects the WhatsApp link too.
 * wa.me wants full international format: country code, no plus, no leading
 * zero.
 */
export const waNumber = (): string => {
  const digits = BRAND.phone.replace(/\D/g, "").replace(/^0+/, "");
  return digits.startsWith("91") ? digits : `91${digits}`;
};

export const waHref = waNumber();

/** The exact wording the client asked for, with the two facts we actually know. */
export const enquiryMessage = (name: string, id: string): string =>
  `Hello ${BRAND.name}, I want to enquire for this product with this ID: ${id} (${name})`;

export const enquiryLink = (name: string, id: string): string =>
  `https://wa.me/${waHref}?text=${encodeURIComponent(enquiryMessage(name, id))}`;

/** A general enquiry, when no single product is in play. */
export const generalEnquiryLink = (subject?: string): string =>
  `https://wa.me/${waHref}?text=${encodeURIComponent(
    subject
      ? `Hello ${BRAND.name}, I would like to enquire about ${subject}.`
      : `Hello ${BRAND.name}, I would like to make an enquiry.`,
  )}`;
