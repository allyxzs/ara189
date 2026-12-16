import { test } from "node:test";
import assert from "node:assert/strict";
import { analisa, destinoDe } from "../src/nucleo.ts";
import { DADOS_DEMO, textoDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("cores da coleta seletiva (CONAMA 275)", () => {
  assert.equal(destinoDe("papel").cor, "azul");
  assert.equal(destinoDe("plástico").cor, "vermelho");
  assert.equal(destinoDe("vidro").cor, "verde");
  assert.equal(destinoDe("metal").cor, "amarelo");
  assert.equal(destinoDe("orgânico").cor, "marrom");
});
test("aliases e material desconhecido", () => {
  assert.equal(destinoDe("latinha".replace("latinha", "lata")).material, "metal");
  assert.throws(() => destinoDe("isopor-xyz"), /desconhecido/);
});
test("demo: desvio do aterro e contaminação", () => {
  const r = analisa(DADOS_DEMO);
  assert.equal(r.itens, 8);
  assert.equal(r.pesoTotalKg, 9.75);
  assert.ok(r.taxaDesvioPct > 80 && r.taxaDesvioPct < 90, `taxa ${r.taxaDesvioPct}`);
  const pizza = r.linhas.find((l) => l.nome.includes("pizza"));
  assert.ok(pizza && pizza.destinoFinal.includes("contaminado"));
  assert.ok(r.co2EvitadoKg > 0);
});
test("água por pessoa contra a referência da ONU", () => {
  const r = analisa(DADOS_DEMO);
  assert.equal(r.agua?.porPessoa, 155);
  assert.ok(r.agua?.leitura.includes("acima"));
  const ok = analisa({ itens: [{ nome: "jornal", material: "papel", peso_g: 100 }], consumo_agua_litros_dia: 200, pessoas: 2 });
  assert.ok(ok.agua?.leitura.includes("dentro"));
});
test("erros de validação", () => {
  assert.throws(() => analisa({ itens: [] }), /itens/);
  assert.throws(() => analisa({ itens: [{ nome: "x", material: "papel", peso_g: 0 }] }), /peso_g/);
});
test("demo e gráfico determinísticos", () => {
  assert.equal(textoDemo(), textoDemo());
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("<svg"));
});
