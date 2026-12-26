import test from "node:test"; import a from "node:assert";
import { problem } from "../lib/moderate.mjs";
test("accepts", () => a.equal(problem("I was curious."), null));
test("rejects", () => { for (const s of ["", "x".repeat(181), "a@b.com", "see spam.com", "+420 777 123 456"]) a.ok(problem(s), s); });
