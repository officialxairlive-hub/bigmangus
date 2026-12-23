import type { Metadata } from "next";
import AdminAuthGate from "@/components/AdminAuthGate";
import AdminNav from "@/components/AdminNav";
import s from "@/styles/admin/admin.module.css";

export const metadata: Metadata = {
  title: "Admin — Big Man Guns",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminAuthGate>
      <div className={s.adminContainer}>
        <AdminNav />
        <main className={s.content}>{children}</main>
      </div>
    </AdminAuthGate>
  );
}
