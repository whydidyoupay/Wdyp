import test from "node:test"; import a from "node:assert";
import { isPaid } from "../lib/verify.mjs";
const p = { sessionId: "cs_1", orderNo: "o1", amount: 100, currency: "USD", test: true };
const ok = { id: "cs_1", payment_status: "paid", client_reference_id: "o1", amount_total: 100, currency: "usd", livemode: false };
test("paid", () => a.ok(isPaid(ok, p)));
test("rejects", () => { for (const x of [{ payment_status: "unpaid" }, { id: "cs_2" }, { amount_total: 1 }, { currency: "czk" }, { client_reference_id: "o2" }, { livemode: true }]) a.ok(!isPaid({ ...ok, ...x }, p)); });
