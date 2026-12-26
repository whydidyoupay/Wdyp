import { db, visible, track } from "../lib/core";
import Form from "./form";
export const dynamic = "force-dynamic";
export default async function Home() {
  await track("home_visit");
  const reasons = await db.message.findMany({ where: visible, orderBy: { publishedAt: "desc" }, take: 5, select: { content: true, slug: true, publishedAt: true, payment: { select: { currency: true } } } });
  return <><Form /><section className="wall-section" id="wall">
    <div className="section-top"><h2 className="section-heading">WALL OF REASONS</h2><a className="read-all" href="/wall">READ ALL REASONS&nbsp; →</a></div>
    {reasons.length ? <div className="reason-grid">{reasons.map((m) => <a className="reason-card" href={`/reason/${m.slug}`} key={m.slug}>
      <div><div className="quote-mark">“</div><blockquote>{m.content}</blockquote></div>
      <time>{m.publishedAt ? m.publishedAt.toISOString().slice(0,10) : "Recently"} <span style={{float:"right",fontWeight:800,color:"#111"}}>{m.payment.currency === "USD" ? "$2" : "2 €"}</span></time>
    </a>)}</div> : <p className="empty-wall">No reasons yet. Be the first to leave one.</p>}
  </section><section className="join-banner"><div style={{display:"flex",gap:20,alignItems:"center"}}><div className="join-mark">✳</div><div><h2>YOUR REASON CAN BE HERE</h2><p>Pay once. Leave your reason. Read everyone else’s.</p></div></div><a className="button" href="#pay">SHARE YOUR REASON</a></section></>;
}
