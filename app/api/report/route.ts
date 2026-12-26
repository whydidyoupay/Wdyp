import { db } from "../../../lib/core";
export async function POST(req: Request) {
  const id = String((await req.formData()).get("id"));
  await db.message.updateMany({ where: { id }, data: { reports: { increment: 1 } } });
  return new Response("Reported. Thank you.");
}
