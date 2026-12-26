import { settle } from "../../lib/core";
export default async function Return({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id: id } = await searchParams;
  const p = id ? await settle(id).catch(() => null) : null;
  if (p?.status === "PAID" && p.message) return <section className="subpage"><h1>PAYMENT RECEIVED.</h1><p>Your reason has been saved. It will appear on the Wall after a quick review.</p><article><p>“{p.message.content}”</p></article><p><a className="button" href={`/reason/${p.message.slug}`}>VIEW YOUR REASON</a></p><p><a href="/wall">Back to the Wall →</a></p></section>;
  if (p?.status === "CANCELLED") return <section className="subpage"><h1>PAYMENT NOT COMPLETED.</h1><p>Nothing was published and you were not charged.</p><a className="button" href="/#pay">TRY AGAIN</a></section>;
  return <section className="subpage"><h1>CONFIRMING PAYMENT.</h1><p>Stripe has not confirmed the payment yet. Please wait a moment and reload this page. Please do not pay twice.</p><a href="/wall">Visit the Wall →</a></section>;
}
