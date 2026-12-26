import { track } from "../../../lib/core";
export async function POST() { await track("share_clicked"); return new Response(null, { status: 204 }); }
