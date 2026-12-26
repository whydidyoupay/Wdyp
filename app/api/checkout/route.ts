import { createHash, randomBytes } from "crypto";
import { z } from "zod";
import { db, stripe, TEST, track } from "../../../lib/core";
import { problem } from "../../../lib/moderate.mjs";
const Body = z.object({ text: z.string().min(3).max(180), currency: z.enum(["EUR", "USD"]) });
const fail = (error: string, status = 400) => Response.json({ error }, { status });
export async function POST(req: Request) {
  const site = process.env.SITE_URL;
  if (!site) return fail("The site is not configured yet.", 500);
  if (req.headers.get("origin") !== new URL(site).origin) return fail("Request refused.", 403);
  const b = Body.safeParse(await req.json().catch(() => null));
  if (!b.success) return fail("Write a reason between 3 and 180 characters.");
  const { currency } = b.data;
  const content = b.data.text.trim();
  const bad = problem(content);
  if (bad) return fail(bad);
  const salt = process.env.IP_SALT;
  if (!salt) return fail("The site is not configured yet.", 500);
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const ipHash = createHash("sha256").update(salt + forwarded).digest("hex");
  if (await db.payment.count({ where: { ipHash, createdAt: { gt: new Date(Date.now() - 600_000) } } }) >= 5) return fail("Too many attempts. Try later.", 429);
  let paymentId: string | undefined;
  try {
    const orderNo = "W" + randomBytes(8).toString("hex");
    const amount = 200;
    const p = await db.payment.create({ data: { orderNo, amount, currency, test: TEST, ipHash, message: { create: { content, slug: randomBytes(9).toString("base64url") } } } });
    paymentId = p.id;
    const s = await stripe().checkout.sessions.create({
      mode: "payment",
      custom_text: { submit: { message: "Your reason is published after payment verification and review." } },
      client_reference_id: orderNo,
      metadata: { orderNo },
      line_items: [{ quantity: 1, price_data: { currency: currency.toLowerCase(), unit_amount: amount, product_data: { name: "One reason on the Wall" } } }],
      success_url: `${site}/return?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${site}/?cancelled=1#pay`,
    });
    await db.payment.update({ where: { id: p.id }, data: { sessionId: s.id } });
    await track("payment_initiated");
    return Response.json({ url: s.url });
  } catch (e) {
    if (paymentId) await db.payment.delete({ where: { id: paymentId } }).catch(() => {});
    console.error("Stripe checkout creation failed", e);
    return fail("Payment could not start. You were not charged.", 500);
  }
}
