import type { MetadataRoute } from "next";

/**
 * Keep the admin panel and the browser-local logs out of search results.
 *
 * This is not access control — it does not stop anyone who knows the URL. It
 * only stops `/admin` being indexed, which is the difference between "a
 * stranger can find it by searching" and "a stranger has to guess it".
 *
 * ⚠️ The admin panel has no authentication. Everything it writes is
 * browser-local, so there is no server-side data to compromise — but the
 * enquiry list, the inventory view and the content editor are all readable by
 * anyone who visits the URL. Before this is genuinely public it needs a real
 * gate: Vercel's Deployment Protection (Pro plans), or middleware with basic
 * auth against an env var, or the backend's own session handling once Supabase
 * is wired.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
  };
}