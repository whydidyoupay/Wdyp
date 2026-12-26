import { notFound } from "next/navigation";
import { db, visible } from "../../../lib/core";
import Share from "./share";
type P = { params: Promise<{ slug: string }> };
const find = async ({ params }: P) => db.message.findFirst({ where: { ...visible, slug: (await params).slug }, include: { payment: true } });
export async function generateMetadata(p: P) {
  const m = await find(p);
  return m ? { title: "Someone paid to say this — WHY DID YOU PAY?", openGraph: { title: "WHY DID YOU PAY?", description: m.content }, alternates: { canonical: `/reason/${m.slug}` } } : {};
}
export default async function Page(p: P) {
  const m = await find(p);
  if (!m) notFound();
  return <><h1>WHY DID YOU PAY?</h1><p className="price">{m.payment.currency === "EUR" ? "€2" : "$2"}</p><article><p>“{m.content}”</p></article><Share />
    <p><a href="/wall">Return to the Wall</a></p><form action="/api/report" method="post"><input type="hidden" name="id" value={m.id} /><button>Report</button></form></>;
}
