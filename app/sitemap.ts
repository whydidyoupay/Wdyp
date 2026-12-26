import { db, visible } from "../lib/core";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const m = await db.message.findMany({ where: visible, select: { slug: true }, take: 49000 });
  return ["", "/wall", "/terms", "/privacy", "/refunds", "/contact", ...m.map(x => `/reason/${x.slug}`)].map(p => ({ url: process.env.SITE_URL + p }));
}
