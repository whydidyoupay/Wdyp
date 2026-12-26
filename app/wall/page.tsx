import { db, visible, TEST } from "../../lib/core";
export const dynamic = "force-dynamic";
export const metadata = { title: "The Wall of Reasons — WHY DID YOU PAY?" };
export default async function Wall({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1);
  const [shown, rows] = await Promise.all([
    db.message.count({ where: visible }),
    db.message.findMany({ where: visible, orderBy: { publishedAt: "desc" }, skip: (page - 1) * 20, take: 20, include: { payment: { select: { currency: true } } } })
  ]);
  return <section className="subpage">
    <h1>WALL OF REASONS</h1>
    <p className="muted">{shown} {shown === 1 ? "reason" : "reasons"} shared anonymously{TEST ? " · test mode" : ""}</p>
    {!shown && <p className="empty-wall">No reasons yet. <a href="/#pay">Be the first.</a></p>}
    {rows.map(m => <article key={m.id}><p>“{m.content}”</p><a className="muted" href={`/reason/${m.slug}`}>{m.publishedAt?.toISOString().slice(0, 10)}</a><span style={{float:"right",fontWeight:800}}>{m.payment.currency === "USD" ? "$2" : "2 €"}</span></article>)}
    <div className="pager">{page > 1 ? <a href={`/wall?page=${page - 1}`}>← Newer</a> : <span/>}{page * 20 < shown ? <a href={`/wall?page=${page + 1}`}>Older reasons →</a> : <span/>}</div>
    <p><a className="button" href="/#pay">SHARE YOUR REASON</a></p>
  </section>;
}
