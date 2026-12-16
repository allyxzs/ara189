import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { criaServidor } from "../src/servidor.ts";

const servidor = criaServidor();
let base = "";
before(async () => {
  await new Promise<void>((ok) => servidor.listen(0, "127.0.0.1", ok));
  base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`;
});
after(() => servidor.close());

test("health", async () => {
  const j = await (await fetch(`${base}/api/health`)).json();
  assert.deepEqual(j, { ok: true, agente: "ara189", porta: 1890 });
});
test("página tem lixeiras seletivas", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("Meio Ambiente Essencial") && html.includes("lixeiras"));
});
test("demo da API", async () => {
  const j = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(j.resumo.itens, 8);
});
test("POST analisar válido e inválido", async () => {
  const ok = await fetch(`${base}/api/analisar`, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ itens: [{ nome: "garrafa", material: "vidro", peso_g: 500 }] }) });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).taxaDesvioPct, 100);
  const mau = await fetch(`${base}/api/analisar`, { method: "POST", body: "{quebrado" });
  assert.equal(mau.status, 400);
});
