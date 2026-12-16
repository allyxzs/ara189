import { createServer, type Server } from "node:http";
import { analisa, PORTA } from "./nucleo.ts";
import { DADOS_DEMO } from "./demo.ts";
import { PAGINA } from "./pagina.ts";

function json(res: import("node:http").ServerResponse, status: number, corpo: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(corpo));
}

export function criaServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara189", porta: PORTA });
    } else if (url.pathname === "/api/demo") {
      json(res, 200, { entrada: DADOS_DEMO, resumo: analisa(DADOS_DEMO) });
    } else if (url.pathname === "/api/analisar" && req.method === "POST") {
      let corpo = "";
      req.on("data", (c) => { corpo += c; if (corpo.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { json(res, 200, analisa(JSON.parse(corpo))); }
        catch (e) { json(res, 400, { erro: e instanceof Error ? e.message : String(e) }); }
      });
    } else {
      json(res, 404, { erro: "rota não encontrada" });
    }
  });
}

export function serve(): void {
  criaServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 189 · Meio Ambiente Essencial em http://127.0.0.1:${PORTA} (Ctrl+C para parar)`);
  });
}
