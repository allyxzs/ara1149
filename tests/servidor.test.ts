import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import type { AddressInfo } from "node:net";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const port = (server.address() as AddressInfo).port;
  try { await fn(`http://127.0.0.1:${port}`); }
  finally { server.close(); }
}

test("health, demo, plan and page endpoints", async () => {
  await withServer(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1149", porta: 11490 });

    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.weeks, 8);
    assert.equal(demo.plan.length, 8);

    const res = await fetch(`${base}/api/plan`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ brushingsPerDay: 2, flossPerWeek: 7, sugaryDrinksPerDay: 0, lastDentistMonthsAgo: 3 }),
    });
    assert.equal(res.status, 200);
    assert.equal((await res.json()).habitScore, 100);

    const page = await (await fetch(`${base}/`)).text();
    assert.match(page, /ARA 1149/);
    assert.match(page, /data-lang="es"/);
  });
});

test("invalid plan input returns 400, unknown route 404", async () => {
  await withServer(async (base) => {
    const bad = await fetch(`${base}/api/plan`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ brushingsPerDay: 99 }),
    });
    assert.equal(bad.status, 400);
    assert.equal((await fetch(`${base}/nope`)).status, 404);
  });
});
