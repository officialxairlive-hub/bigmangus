"use client";

import { useRouter } from "next/navigation";
import s from "@/styles/mobile-back.module.css";

interface Props {
  fallbackHref?: string;
  label?: string;
  onDark?: boolean;
}

/**
 * Clear one-step Back button shown on mobile screens (<= 899px).
 * Uses browser history when available, falling back to `fallbackHref`.
 */
export default function MobileBackButton({
  fallbackHref = "/store",
  label = "Back",
  onDark = false,
}: Props) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={`${s.btn} ${onDark ? s.onDark : s.onLight}`}
      aria-label={`Go ${label.toLowerCase()}`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M19 12H5" />
        <path d="M11 18l-6-6 6-6" />
      </svg>
      <span>{label}</span>
    </button>
  );
}
