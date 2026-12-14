import assert from "node:assert/strict";
import { test } from "node:test";
import app from "../src/index.js";
import { parseResult, signNumber } from "../src/tracker.js";

const html = `
<div class="alert alert-success"><strong>Found</strong> <strong>JNE Express</strong> <strong>CGK123456789</strong></div>
<table>
  <tr><td>Dikirim tanggal</td><td>:</td><td>12-12-2026 15:02</td></tr>
  <tr><td>Dikirim oleh</td><td>:</td><td>SAMPLE SHOP</td></tr>
  <tr><td>Dikirim ke</td><td>:</td><td>SURABAYA
      JAWA TIMUR</td></tr>
</table>
<span id="status_resi">ON PROCESS</span><span id="last_position">Warehouse Surabaya</span>
<div id="collapseTwo"><table class="table">
  <tr><td>Tanggal</td><td>Keterangan</td></tr>
  <tr><td>12-12-2026 15:02</td><td>Received at counter</td></tr>
</table></div>`;

test("parses a cekresi result page", () => {
  const result = parseResult(html);
  assert.equal(result?.courier, "JNE Express");
  assert.equal(result?.trackingNumber, "CGK123456789");
  assert.equal(result?.destination, "SURABAYA JAWA TIMUR");
  assert.deepEqual(result?.history, [{ time: "12-12-2026 15:02", description: "Received at counter" }]);
  assert.equal(parseResult("<html></html>"), null);
});

test("signs numbers deterministically", () => {
  assert.equal(signNumber("CGK123456789"), signNumber("CGK123456789"));
  assert.ok(signNumber("CGK123456789").length > 10);
});

test("demo mode serves samples and never goes live", async () => {
  process.env.DEMO_MODE = "true";
  const ok = await app.request("/api/track/jp0000000001");
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).data.courier, "J&T Express");
  const unknown = await app.request("/api/track/XX9999999999");
  assert.equal(unknown.status, 404);
  assert.match((await unknown.json()).message, /sample/);
  assert.equal((await app.request("/api/track/bad!")).status, 400);
});

test("Vercel defaults to demo mode", async () => {
  delete process.env.DEMO_MODE;
  process.env.VERCEL = "1";
  const res = await app.request("/api/");
  assert.equal((await res.json()).demo, true);
  delete process.env.VERCEL;
});
