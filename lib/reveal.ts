/**
 * Scroll reveal, with a fail-safe.
 *
 * Elements are marked `data-reveal="pending"` (hidden) only from JavaScript, so
 * with JS off nothing is ever hidden. The IntersectionObserver then flips them
 * to "in".
 *
 * The fail-safe matters: an observer that never reports — a headless browser, a
 * preview iframe, an odd embedding — would leave the content permanently
 * invisible, which is far worse than a missing animation. So after `failsafeMs`
 * everything is revealed regardless of what the observer did.
 */
export function revealOnScroll(
  container: HTMLElement | null,
  targets: HTMLElement[],
  options: { staggerMs?: number; failsafeMs?: number } = {},
): () => void {
  const { staggerMs = 70, failsafeMs = 1500 } = options;
  if (!container || !targets.length) return () => {};

  // reduced motion: never hide anything in the first place
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return () => {};
  }

  targets.forEach((t) => {
    t.dataset.reveal = "pending";
  });

  let shown = false;
  let timer = 0;
  let io: IntersectionObserver | null = null;

  const show = () => {
    if (shown) return;
    shown = true;
    window.clearTimeout(timer);
    io?.disconnect();
    targets.forEach((t, i) => {
      t.style.transitionDelay = `${Math.min(i * staggerMs, 360)}ms`;
      t.dataset.reveal = "in";
    });
  };

  io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) show();
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  io.observe(container);

  timer = window.setTimeout(show, failsafeMs);

  return () => {
    window.clearTimeout(timer);
    io?.disconnect();
  };
}
