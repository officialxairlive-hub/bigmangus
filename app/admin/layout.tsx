import type { Metadata } from "next";
import AdminNav from "@/components/AdminNav";
import s from "@/styles/admin/admin.module.css";

/**
 * The admin panel.
 *
 * ⚠️ Kept out of search results via noindex/nofollow.
 */
export const metadata: Metadata = {
  title: "Admin — Big Man Guns",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.adminContainer}>
      <AdminNav />
      <main className={s.content}>{children}</main>
    </div>
  );
}
