import { analisa } from "./nucleo.ts";
import { DADOS_DEMO } from "./demo.ts";

// SVG determinístico: peso por lixeira na demo.
export function graficoSVG(): string {
  const r = analisa(DADOS_DEMO);
  const max = Math.max(...r.porLixeira.map((l) => l.pesoKg));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 430" role="img" aria-label="Peso por lixeira na demonstração">\n`;
  s += `<rect width="880" height="430" fill="#07120a"/><text x="40" y="46" font-family="sans-serif" font-size="24" font-weight="700" fill="#f2fbe9">ARA 189 · para onde vai a faxina de sábado</text>\n`;
  s += `<text x="40" y="74" font-family="sans-serif" font-size="15" fill="#a9c79a">peso por lixeira (kg) · desvio do aterro: ${r.taxaDesvioPct}%</text>\n`;
  r.porLixeira.forEach((l, i) => {
    const y = 104 + i * 44;
    const larg = Math.round((l.pesoKg / max) * 430);
    s += `<text x="40" y="${y + 20}" font-family="sans-serif" font-size="15" fill="#e6f5d8">${l.lixeira}</text>\n`;
    s += `<rect x="360" y="${y}" width="${larg}" height="26" rx="13" fill="${l.corHex}"/>\n`;
    s += `<text x="${372 + larg}" y="${y + 19}" font-family="sans-serif" font-size="15" font-weight="700" fill="#f2fbe9">${l.pesoKg} kg</text>\n`;
  });
  s += `</svg>\n`;
  return s;
}
