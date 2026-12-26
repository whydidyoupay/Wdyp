import { settle, stripe } from "../../../lib/core";
export async function POST(req: Request) {
  let event;
  try { event = stripe().webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature")!, process.env.STRIPE_WEBHOOK_SECRET!); }
  catch { return new Response("Bad signature", { status: 400 }); }
  if (["checkout.session.completed", "checkout.session.async_payment_succeeded", "checkout.session.expired"].includes(event.type))
    await settle((event.data.object as { id: string }).id); // a thrown error returns 500, so Stripe retries
  return new Response("ok");
}
