import Link from "next/link";
import s from "@/styles/admin/admin.module.css";

export default function OrdersPage() {
  return (
    <div>
      <h1 className={s.pageTitle}>Enquiry-Based Store</h1>
      <div className={s.card} style={{ maxWidth: 680 }}>
        <p style={{ color: "#e5e7eb", fontSize: 15, lineHeight: 1.65, margin: "0 0 18px" }}>
          Big Man Guns quotes products directly on enquiry (via WhatsApp and the Contact form) rather than online cart checkout, in compliance with Arms Act 2016 rules.
        </p>
        <Link href="/admin/enquiries" className={s.btnPrimary} style={{ display: "inline-block", textDecoration: "none" }}>
          Go to Customer Enquiries →
        </Link>
      </div>
    </div>
  );
}
