import { analisa, type Entrada, type Resumo } from "./nucleo.ts";

// Dados fictícios fixos (referência 2026-12-16): a faxina de sábado de uma família.
export const DADOS_DEMO: Entrada = {
  itens: [
    { nome: "jornais e caixas de papelão", material: "papel", peso_g: 1800 },
    { nome: "garrafas PET e potes", material: "plástico", peso_g: 650 },
    { nome: "garrafas de vidro", material: "vidro", peso_g: 2400 },
    { nome: "latinhas de alumínio", material: "metal", peso_g: 420 },
    { nome: "cascas e restos de comida", material: "orgânico", peso_g: 3100 },
    { nome: "pilhas usadas", material: "eletrônico", peso_g: 180 },
    { nome: "caixa de pizza engordurada", material: "papel", peso_g: 300, contaminado: true },
    { nome: "fraldas e papel higiênico", material: "rejeito", peso_g: 900 },
  ],
  consumo_agua_litros_dia: 620,
  pessoas: 4,
};

export function textoResumo(r: Resumo): string {
  let s = `Separação: ${r.itens} itens · ${r.pesoTotalKg} kg no total · ${r.pesoReciclavelKg} kg desviados do aterro (${r.taxaDesvioPct}%)\n`;
  s += `CO₂ evitado estimado: ${r.co2EvitadoKg} kg (fatores didáticos por material)\n`;
  s += "Por lixeira:\n";
  for (const l of r.porLixeira) s += `  - ${l.lixeira}: ${l.pesoKg} kg (${l.itens} item(ns))\n`;
  if (r.agua) s += `Água: ${r.agua.litrosDia} L/dia para ${r.agua.pessoas} pessoa(s) = ${r.agua.porPessoa} L/pessoa/dia — ${r.agua.leitura}\n`;
  s += "Dicas:\n";
  for (const d of r.dicas) s += `  - ${d}\n`;
  return s;
}

export function textoDemo(): string {
  return "Demonstração determinística (dados fictícios, referência 2026-12-16)\n"
    + "ARA 189 · Meio Ambiente Essencial — faxina de sábado de uma família de 4\n"
    + textoResumo(analisa(DADOS_DEMO));
}
