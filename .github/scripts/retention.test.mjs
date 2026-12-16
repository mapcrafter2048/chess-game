import test from "node:test";
import assert from "node:assert/strict";
import { candidates, removeExpired } from "./retention.mjs";

const day = 86400000;
const now = Date.parse("2026-12-16T12:00:00Z");
const record = (id, environment = "Preview", login = "vercel[bot]") => ({
  id, environment, creator: { login }, created_at: new Date(now + id).toISOString(),
});

test("keeps the newest three production and two preview successes independently", async () => {
  const records = [1, 2, 3, 4].flatMap(i => [record(i), record(i + 4, "Production")]);
  records.push(record(4), record(9, "Staging"), record(10, "Preview", "other"));
  const expired = await candidates(records, id => ({ id, state: "success" }));
  assert.deepEqual(expired.map(d => d.id), [5, 2, 1]);
});

test("ages failures from status time and skips missing and unfinished statuses", async () => {
  const states = ["pending", "queued", "in_progress", "failure", "error", "inactive", "unknown", null];
  const expired = await candidates(states.map((_, i) => record(i + 1)), id =>
    states[id - 1] && { id, state: states[id - 1],
      created_at: new Date(now - 7 * day + (id === 4 ? 1 : 0)).toISOString() }, now);
  assert.deepEqual(expired.map(d => d.id), [6, 5]);
});

test("rechecks status before writing and resumes after interrupted deactivation", async () => {
  const writes = [];
  const records = ["success", "inactive", "failure"].map((state, i) =>
    ({ id: i + 1, status: { id: i + 1, state } }));
  await removeExpired(records, id => id === 1 ? { id: 7, state: "pending" } : records[id - 1].status,
    id => writes.push(["inactive", id]), id => writes.push(["delete", id]));
  assert.deepEqual(writes, [["delete", 2], ["inactive", 3], ["delete", 3]]);
});
