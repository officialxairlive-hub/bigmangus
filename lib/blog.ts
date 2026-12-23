/**
 * Journal posts.
 *
 * A post is one ordered body of text plus a cover image and any number of
 * attachments. The body uses a deliberately small markup rather than HTML or
 * raw Markdown:
 *
 *   ## Heading            a section heading
 *   A paragraph.          blank line between paragraphs
 *   - item                a bullet list
 *   > quote               a pull quote
 *   ![alt](src)           an image, inline
 *   **bold** and [text](href)
 *
 * Small on purpose. The admin is typing into a textarea, not a rich editor —
 * six rules can be explained on the page itself, and there is no way to write
 * something the renderer cannot show.
 *
 * The renderer (components/PostBody.tsx) builds React nodes from this and
 * never uses dangerouslySetInnerHTML, so nothing typed here is ever executed
 * as markup.
 */

export type PostAttachment = {
  id: string;
  label: string;
  /** `pdf` gets a document chip, `link` an arrow. */
  kind: "pdf" | "link";
  /** A URL, a site-relative path, or an uploaded data URL. */
  href: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  cover?: string;
  author: string;
  /** ISO date. */
  date: string;
  tags: string[];
  body: string;
  attachments: PostAttachment[];
  published: boolean;
  /** True for the posts that ship with the site, so the admin can hide one
   *  but cannot accidentally lose it. */
  builtIn?: boolean;
};

export const POST_TEMPLATE = `## Start with the heading

Write the opening paragraph here. Leave a blank line between paragraphs and
they will be separated properly on the page.

## A second section

- A bullet point
- Another one

> A pull quote, if you want one.

**Bold** works, and so do [links](https://example.com). An image in the body
looks like this: ![alt text](/photos/target-9ring.webp)
`;

export const DEFAULT_POSTS: Post[] = [
  {
    slug: "the-four-rules",
    title: "The Four Rules, and Why They Are Not Optional",
    excerpt:
      "Every handling habit worth having comes out of four sentences. Learn these before anything else.",
    cover: "/articles/safety-four-rules.jpg",
    author: "Big Man Guns",
    date: "2026-10-02",
    tags: ["Safety", "Fundamentals"],
    builtIn: true,
    published: true,
    attachments: [
      {
        id: "a1",
        label: "Our safety notice",
        kind: "link",
        href: "/legal/disclaimer",
      },
    ],
    body: `Everything that follows on this site assumes these four rules. They are not a formality, and they are not aimed only at firearms — they are the whole of safe handling, and an airgun in a bedroom teaches exactly the same habits as a rifle on a range.

## The four

- Treat every gun as loaded until you have personally checked it.
- Never point it at anything you are not willing to destroy.
- Keep your finger off the trigger until your sights are on the target.
- Be certain of what is behind your target.

## Why they work

Each rule covers a different failure. The first stops the accident you did not expect; the second stops the one that happens while you are distracted; the third stops the one that happens while you are startled. The fourth stops the one that happens fifty metres away, where you are not.

> Habit is what you fall back on when you are tired, hurried or showing off. Those are the three conditions accidents live in.

## Turning them into habit

Rules learned by reading fade. Rules learned by repetition do not. Unload before you put a piece away, every time, even when you know it is already empty — the point is not this time, it is the thousandth time.

If you shoot with someone who shoots with someone who skips a rule, say so. That is not rudeness; it is the only thing that keeps a range safe.`,
  },
  {
    slug: "airgun-care-in-an-indian-summer",
    title: "Looking After an Airgun Through an Indian Summer",
    excerpt:
      "Heat and humidity are hard on springs, seals and bluing. A short routine keeps a gun shooting straight for years.",
    cover: "/articles/airgun-summer-care.jpg",
    author: "Big Man Guns",
    date: "2026-09-18",
    tags: ["Care", "Maintenance"],
    builtIn: true,
    published: true,
    attachments: [],
    body: `An airgun is a machine with rubber and leather inside it, and both of those dislike heat and damp. Most of what shortens a gun's life in India is not shooting it — it is storing it badly.

## Where it should live

Somewhere dry, out of direct sun, and at a steady temperature. A locked cupboard inside the house is right. A car boot is not: a parked car in May reaches temperatures that will harden seals and soften lubricant, and the same car cools overnight into condensation.

The hard case you bought is for transport. Leaving a gun sealed in foam for months in a humid room holds moisture against the metal.

## After a session

- Wipe the metal down before it goes away.
- Put a light film of the oil the maker recommends on the blued surfaces. A rag with a few drops on it, not a soaked one.
- Leave the action unloaded and, where the design allows, uncocked.
- Check pellets are stored dry — a tin of damp pellets will oxidise, and oxidised pellets shoot badly and foul the barrel.

## Springs, seals and gas

Spring and gas-ram guns left cocked for long periods lose power. If your gun was cocked and put away, that is a habit worth breaking. For CO₂ guns, do not leave a capsule pierced in the gun for weeks; the seal takes a permanent set and you lose gas every time you fit a new one.

> If accuracy drops before anything else does, the barrel needs cleaning. If power drops, suspect a seal.

## The check before you store it

Breech clear, pellet out, safety on where there is one, wiped down, somewhere dry. Four seconds of work, and it is the difference between a gun that is still good in ten years and one that is not.`,
  },
  {
    slug: "what-the-arms-act-covers",
    title: "What the Arms Act Covers, and What It Does Not",
    excerpt:
      "Airguns below the prescribed threshold sit outside the Arms Act. That is a fact about the law, not a licence to be careless.",
    cover: "/articles/arms-act-legal.jpg",
    author: "Big Man Guns",
    date: "2026-09-05",
    tags: ["Law", "Buying"],
    builtIn: true,
    published: true,
    attachments: [
      {
        id: "a1",
        label: "Airgun & Ammunition Policy",
        kind: "link",
        href: "/legal/airgun-policy",
      },
      {
        id: "a2",
        label: "Safety notice & disclaimer",
        kind: "link",
        href: "/legal/disclaimer",
      },
    ],
    body: `This is the question we are asked more than any other, and it deserves a straight answer.

## The short version

Airguns below the prescribed threshold fall outside the Arms Act, 1959. You do not need a licence to buy or keep one of those. What sits above the threshold, and firearms proper, do require a licence, and this shop does not deal in them.

## Why we still talk about safety

Being outside the Act is a fact about paperwork, not about whether an airgun can hurt someone. It can — a pellet at close range will take an eye, and there is no version of this where handling rules stop applying because a licence was not needed.

## What you are still responsible for

- Knowing the rules where you live. Airgun rules vary between states, and some places restrict carrying or transport.
- Storing it so that nobody who should not have it, can get it.
- Using it somewhere a stray shot cannot reach a person, an animal or property.

> The law sets a floor. It has never been the whole of the obligation.

## If you are unsure

Ask before you buy, not after. Call the store and describe what you want to do with it. If the honest answer is that it needs a licence, we will tell you that rather than sell you something you cannot legally keep.`,
  },
];