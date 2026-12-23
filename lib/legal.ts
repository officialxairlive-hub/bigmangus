/**
 * The legal and policy pages.
 *
 * Held as data rather than as six hand-written pages, so the wording lives in
 * one file and the index, the sidebar and each page all read from the same
 * source. Adding a policy is adding an object here.
 *
 * ── Read this before launching ────────────────────────────────────────────
 * The prose below is written to be accurate about what this shop does — in
 * particular the airgun section, which correctly states that airguns sit
 * outside the Arms Act and that no live ammunition or licensed firearms are
 * sold. It is NOT legal advice, and nothing here has been reviewed by a
 * lawyer.
 *
 * Anything in a policy's `pending` array is a business decision nobody has
 * given us yet. Those render in a marked "needs sign-off" block so they cannot
 * be missed, and that block disappears from a page automatically once its
 * `pending` array is emptied. Confirm the numbers, fill them into the prose,
 * then clear the array — and have the whole set reviewed by a lawyer before
 * launch.
 */

export type LegalSection = {
  heading: string;
  body: string[];
};

export type Policy = {
  slug: string;
  title: string;
  /** One line for the index and the meta description. */
  summary: string;
  updated: string;
  sections: LegalSection[];
  /** Business decisions still to be confirmed. Renders a visible callout. */
  pending?: string[];
};

export const LEGAL_UPDATED = "16 October 2026";

export const POLICIES: Policy[] = [
  {
    slug: "airgun-policy",
    title: "Airgun & Ammunition Policy",
    summary:
      "What we sell, what we cannot sell, and what you need to know before ordering an airgun in India.",
    updated: LEGAL_UPDATED,
    sections: [
      {
        heading: "What we sell",
        body: [
          "Big Man Guns sells airguns, CO₂ and PCP equipment, pellets, targets, holsters, cases, clothing, knives, tools and training accessories.",
          "Airguns below the prescribed threshold fall outside the Arms Act, 1959. They are what this shop is built around, and they are what the majority of our customers shoot.",
        ],
      },
      {
        heading: "What we do not sell",
        body: [
          "We do not sell live ammunition of any kind.",
          "We do not sell firearms that require a licence under the Arms Act, 1959, and we do not act as an agent for a licence transfer or a dealer-to-dealer transfer.",
          "We do not sell prohibited or restricted items, or any item that requires a permit we are not able to verify.",
          "If you ask us for something in this list, we will tell you plainly that we cannot supply it and point you to the correct channel.",
        ],
      },
      {
        heading: "Age",
        body: [
          "You must be 18 or over to buy from this site. The storefront asks for confirmation on entry, and we may ask for proof of age before dispatch.",
          "An order placed by someone under 18 will be cancelled and refunded in full.",
        ],
      },
      {
        heading: "Your responsibilities",
        body: [
          "You are responsible for knowing and following the law that applies where you live. Airgun rules vary between states, and some areas restrict carrying, transport or use.",
          "You are responsible for storing anything you buy from us securely and out of reach of children, and for using it only in a safe place with a safe backstop.",
        ],
      },
      {
        heading: "Delivery restrictions",
        body: [
          "Some pin codes and some states carry restrictions on what can be delivered. If an order cannot legally reach you, we will cancel it and refund it in full rather than send it.",
        ],
      },
    ],
  },

  {
    slug: "privacy",
    title: "Privacy Policy",
    summary: "What we collect, why we collect it, and what we do not do with it.",
    updated: LEGAL_UPDATED,
    sections: [
      {
        heading: "What we collect",
        body: [
          "When you place an order or send an enquiry we collect the details needed to answer you and to deliver: your name, phone number, email address, delivery address, and what you ordered.",
          "If you contact us by phone or email we keep that correspondence so we can pick the conversation back up.",
        ],
      },
      {
        heading: "What we never collect",
        body: [
          "We do not store your card number, CVV or UPI credentials. Card and UPI payments are handled by the payment provider, and we only ever see the result — paid, pending or failed.",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          "To process and deliver your order, to answer your questions, to handle a return or a warranty claim, and to keep the records we are required to keep.",
          "If you have asked us to, we will use your email or phone number to tell you about new stock and offers. You can stop that at any time by telling us.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "The courier that delivers your order, the payment provider that processes it, and anyone we are legally required to share it with.",
          "Nobody else. We do not sell your details, and we do not hand them to advertisers.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "Order and tax records are kept for as long as the law requires. Enquiries that do not become orders are kept only as long as they are useful.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "Ask us and we will tell you what we hold about you, correct it, or delete it where we are not required to keep it. Write to the email address below and we will deal with it.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "This site uses only what it needs to work — remembering your age confirmation and your preferences in your own browser. We do not run advertising trackers.",
        ],
      },
    ],
  },

  {
    slug: "terms",
    title: "Terms of Use",
    summary: "The rules for using this site and buying from us.",
    updated: LEGAL_UPDATED,
    sections: [
      {
        heading: "Using this site",
        body: [
          "By using this site you agree to these terms. If you do not agree with them, please do not use the site.",
          "The content here is for information. Product descriptions, specifications and guidance are written carefully and in good faith, but they are not a substitute for reading the manufacturer's own documentation.",
        ],
      },
      {
        heading: "Orders",
        body: [
          "An order is an offer to buy. It is accepted when we confirm dispatch — not when the order is placed.",
          "If something you ordered is out of stock, mispriced, or cannot legally be delivered to you, we will contact you and cancel that part of the order with a full refund.",
        ],
      },
      {
        heading: "Prices",
        body: [
          "Prices are in Indian Rupees and include GST where it applies. We may change prices and offers at any time, but never after we have accepted your order.",
        ],
      },
      {
        heading: "Accuracy",
        body: [
          "Photographs are of the actual products we stock, but finish, packaging and small details can differ between batches. Where a specification matters to you, ask us and we will confirm it before you buy.",
        ],
      },
      {
        heading: "Our content",
        body: [
          "The text, photographs and design on this site belong to us or are used with permission. Please do not reuse them commercially without asking.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "We are responsible for supplying what you ordered, in good condition, as described. We are not responsible for how an item is used after delivery, or for any consequence of using it outside the law or outside safe practice.",
        ],
      },
      {
        heading: "Which law applies",
        body: [
          "These terms are governed by Indian law, and the courts at our place of business have jurisdiction.",
        ],
      },
    ],
  },

  {
    slug: "shipping",
    title: "Shipping & Delivery",
    summary: "Where we deliver, how long it takes, and what it costs.",
    updated: LEGAL_UPDATED,
    sections: [
      {
        heading: "Where we deliver",
        body: [
          "We deliver across India through a courier partner. We do not currently ship outside India.",
          "Some pin codes and some states carry restrictions on certain items. Where an order cannot legally be delivered, we cancel it and refund it in full.",
        ],
      },
      {
        heading: "Dispatch",
        body: [
          "In-stock orders are usually dispatched within two working days. Orders placed on a Sunday or a public holiday begin on the next working day.",
          "If something is going to take longer, we will tell you before you pay rather than after.",
        ],
      },
      {
        heading: "Tracking",
        body: [
          "You will get a tracking reference by email or SMS once the parcel leaves us. If it has not arrived within the estimate, call us and we will chase it.",
        ],
      },
      {
        heading: "Damaged in transit",
        body: [
          "If a parcel arrives damaged, photograph it before opening it fully where you can, and tell us within 48 hours. We will replace it or refund it.",
        ],
      },
      {
        heading: "Failed delivery",
        body: [
          "If a parcel comes back to us because nobody was available and it was not collected, we will contact you to arrange redelivery. A second delivery may carry a charge.",
        ],
      },
    ],
    pending: [
      "Delivery charges, and whether there is a free-delivery threshold",
      "The courier partner we name on the page",
      "Typical delivery window per zone (metro / rest of India / remote)",
    ],
  },

  {
    slug: "returns",
    title: "Returns, Refunds & Warranty",
    summary: "What you can send back, in what condition, and how a refund reaches you.",
    updated: LEGAL_UPDATED,
    sections: [
      {
        heading: "If something is wrong",
        body: [
          "If an item arrives damaged, faulty, or is not what you ordered, tell us and we will make it right — a replacement or a full refund, your choice.",
          "None of this affects your rights under the Consumer Protection Act, 2019.",
        ],
      },
      {
        heading: "Changing your mind",
        body: [
          "An unused item in its original packaging, with everything that came with it, can be returned. Start the return from your order confirmation email, or just call us.",
          "The item has to come back unused and complete. Once we have checked it, we refund the price you paid.",
        ],
      },
      {
        heading: "What cannot come back",
        body: [
          "Pellets, gas capsules and CO₂ cartridges, once the seal is broken — for safety and hygiene reasons these cannot be resold.",
          "Anything that has been used, fired, modified or assembled.",
          "Special orders and anything we had to bring in specifically for you, unless it is faulty.",
        ],
      },
      {
        heading: "How a refund reaches you",
        body: [
          "Refunds go back the way you paid. Card and UPI refunds are raised as soon as we have checked the return and typically land within five to seven working days, depending on your bank.",
          "Cash on delivery orders are refunded by bank transfer to an account in your name.",
        ],
      },
      {
        heading: "Warranty",
        body: [
          "Most airguns and accessories carry the manufacturer's warranty. We will help you raise the claim and handle the shipping, but the decision on a warranty repair sits with the manufacturer.",
          "Warranty does not cover wear items — seals, springs, O-rings and batteries — or damage from a modification or from use outside the maker's instructions.",
        ],
      },
    ],
    pending: [
      "The return window, in days, counted from delivery",
      "Who pays return shipping on a change-of-mind return",
      "Whether the price of the original delivery is refunded on a change-of-mind return",
    ],
  },

  {
    slug: "disclaimer",
    title: "Safety Notice & Disclaimer",
    summary: "How to handle what you buy from us, and the limits of what we can tell you.",
    updated: LEGAL_UPDATED,
    sections: [
      {
        heading: "Always treat it as loaded",
        body: [
          "Treat every airgun as loaded until you have personally checked it, and never point it at anything you are not willing to destroy.",
          "Keep your finger off the trigger until your sights are on the target, and be certain of what is behind it.",
        ],
      },
      {
        heading: "Protect your eyes",
        body: [
          "Pellets and BBs bounce. Wear eye protection every time, including for dry practice, and hearing protection on anything with a report.",
        ],
      },
      {
        heading: "Store it properly",
        body: [
          "Store airguns and gas unloaded, separate from pellets, and out of reach of children. If you own a firearm under licence, store it according to the conditions of that licence.",
        ],
      },
      {
        heading: "Our guidance is guidance",
        body: [
          "The buying guides, care notes and training material on this site are general information written to be useful. They are not a certified training course, and they do not replace instruction from a qualified range officer or coach.",
        ],
      },
      {
        heading: "We are not liable for misuse",
        body: [
          "We are responsible for the quality of what we sell, not for what happens after it leaves us. Misuse, use outside the law, use without protection, or use of a modified item is entirely at your own risk.",
        ],
      },
    ],
  },
];

export const policyBySlug = (slug: string): Policy | undefined =>
  POLICIES.find((p) => p.slug === slug);
