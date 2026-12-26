import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { db, TEST, track } from "../../lib/core";
export const dynamic = "force-dynamic";
async function act(f: FormData) {
  "use server";
  if ((await headers()).get("authorization") !== "Basic " + btoa("admin:" + process.env.ADMIN_PASSWORD)) throw new Error("Denied");
  const id = String(f.get("id")), to = String(f.get("to"));
  if (to === "DELETE") await db.message.delete({ where: { id } });
  else if (to === "APPROVED" || to === "REJECTED" || to === "HIDDEN") await db.message.update({ where: { id }, data: { moderation: to, publishedAt: to === "APPROVED" ? new Date() : undefined } });
  if (to === "APPROVED") await track("message_published");
  revalidatePath("/admin");
}
export default async function Admin({ searchParams }: { searchParams: Promise<{ q?: string; c?: string }> }) {
  const { q = "", c = "" } = await searchParams;
  const events = await db.event.groupBy({ by: ["name"], _sum: { count: true } });
  const [sums, rows] = await Promise.all([
    db.payment.groupBy({ by: ["currency"], where: { status: "PAID", test: TEST }, _count: true, _sum: { amount: true } }),
    db.message.findMany({ where: { content: { contains: q, mode: "insensitive" }, payment: { test: TEST, ...(c && { currency: c }) } }, include: { payment: true }, orderBy: { createdAt: "desc" }, take: 100 })]);
  return <><p>{TEST ? "Sandbox" : "Production"}. {sums.map(s => `${s.currency}: ${s._count} paid, ${(s._sum.amount ?? 0) / 100} gross`).join("; ")}</p>
    <p>{events.map(e => `${e.name}: ${e._sum.count}`).join(", ")}</p>
    <form><input name="q" defaultValue={q} placeholder="Search" /><select name="c" defaultValue={c}><option value="">All</option><option>EUR</option><option>USD</option></select><button>Filter</button></form>
    {rows.map(m => <article key={m.id}><p>{m.content}</p><small>{m.moderation}, payment {m.payment.status}, {m.payment.currency}, reports {m.reports}</small>
      <form action={act}><input type="hidden" name="id" value={m.id} />{["APPROVED", "REJECTED", "HIDDEN", "DELETE"].map(v => <button key={v} name="to" value={v} disabled={v === "APPROVED" && m.payment.status !== "PAID"}>{v.toLowerCase()}</button>)}</form></article>)}</>;
}
