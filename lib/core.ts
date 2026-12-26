import { PrismaClient } from "@prisma/client";
import Stripe from "stripe";
import { isPaid } from "./verify.mjs";
const g = globalThis as unknown as { db?: PrismaClient };
export const db = (g.db ??= new PrismaClient());
const key = process.env.STRIPE_SECRET_KEY ?? "";
export const TEST = !key.startsWith("sk_live");
export const currencies = () => ["EUR", "USD"] as const;
export const visible = { moderation: "APPROVED" as const, payment: { status: "PAID" as const, test: TEST } };
export function stripe() {
  if (!key.startsWith("sk_test_") && !key.startsWith("sk_live_")) throw new Error("Missing or invalid Stripe secret key");
  if (!TEST && process.env.ALLOW_LIVE !== "yes") throw new Error("Live payments not approved");
  return new Stripe(key);
}
/** Retrieve payment status from Stripe; never trust the browser redirect alone. */
export async function settle(sessionId: string) {
  const p = await db.payment.findUnique({ where: { sessionId }, include: { message: true } });
  if (!p || p.status === "PAID") return p;
  const s = await stripe().checkout.sessions.retrieve(sessionId);
  const status = isPaid(s, p) ? "PAID" as const : s.status === "expired" ? "CANCELLED" as const : null;
  if (!status) return p;
  await db.$transaction(async tx => {
    const n = await tx.payment.updateMany({ where: { id: p.id, status: "PENDING" }, data: { status, paidAt: status === "PAID" ? new Date() : null } });
    if (n.count) await tx.paymentEvent.create({ data: { paymentId: p.id, status } });
  });
  if (status === "PAID") await track("payment_completed");
  return { ...p, status };
}
/** Daily aggregate counters only. */
export async function track(name: string) {
  const key = { name: TEST ? `test_${name}` : name, day: new Date().toISOString().slice(0, 10) };
  await db.event.upsert({ where: { name_day: key }, create: { ...key, count: 1 }, update: { count: { increment: 1 } } }).catch(console.error);
}
