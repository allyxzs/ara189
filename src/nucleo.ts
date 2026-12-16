// ARA 189 — Meio Ambiente Essencial: núcleo puro e testável.
export const VERSAO = "1.0.0";
export const PORTA = 1890;

export interface Item {
  nome: string;
  material: string;
  peso_g: number;
  contaminado?: boolean;
}
export interface Entrada {
  itens: Item[];
  consumo_agua_litros_dia?: number;
  pessoas?: number;
}
export interface Destino {
  material: string;
  lixeira: string;
  cor: string;
  corHex: string;
  reciclavel: boolean;
  orientacao: string;
  co2EvitadoKgPorKg: number;
}

// Coleta seletiva brasileira (cores da Resolução CONAMA 275/2001).
export const DESTINOS: Record<string, Destino> = {
  papel: { material: "papel", lixeira: "azul", cor: "azul", corHex: "#3b82f6", reciclavel: true, co2EvitadoKgPorKg: 0.9, orientacao: "Seco e limpo; papel engordurado ou higiênico não recicla." },
  plastico: { material: "plástico", lixeira: "vermelha", cor: "vermelho", corHex: "#ef4444", reciclavel: true, co2EvitadoKgPorKg: 1.5, orientacao: "Enxágue rápido para tirar restos; tampas podem ir junto." },
  vidro: { material: "vidro", lixeira: "verde", cor: "verde", corHex: "#22c55e", reciclavel: true, co2EvitadoKgPorKg: 0.3, orientacao: "Quebrado: embrulhe e sinalize para proteger o coletor." },
  metal: { material: "metal", lixeira: "amarela", cor: "amarelo", corHex: "#eab308", reciclavel: true, co2EvitadoKgPorKg: 4.0, orientacao: "Latas amassadas ocupam menos espaço; alumínio é o campeão da reciclagem." },
  organico: { material: "orgânico", lixeira: "marrom", cor: "marrom", corHex: "#a16207", reciclavel: true, co2EvitadoKgPorKg: 0.5, orientacao: "Restos de comida e poda viram composto; evite misturar com plástico." },
  madeira: { material: "madeira", lixeira: "preta", cor: "preto", corHex: "#6b7280", reciclavel: true, co2EvitadoKgPorKg: 0.4, orientacao: "Madeira limpa pode ser reaproveitada; tratada/vernizada exige ponto específico." },
  eletronico: { material: "eletrônico", lixeira: "ponto de coleta especial", cor: "roxo", corHex: "#a855f7", reciclavel: true, co2EvitadoKgPorKg: 2.0, orientacao: "Nunca no lixo comum: pilhas, baterias e aparelhos vão a ecopontos/lojas." },
  perigoso: { material: "perigoso", lixeira: "coleta especial (logística reversa)", cor: "laranja", corHex: "#f97316", reciclavel: false, co2EvitadoKgPorKg: 0, orientacao: "Remédios, óleo, tinta e químicos: devolva no ponto de venda/farmácia." },
  rejeito: { material: "rejeito", lixeira: "cinza (lixo comum)", cor: "cinza", corHex: "#9ca3af", reciclavel: false, co2EvitadoKgPorKg: 0, orientacao: "O que não recicla nem compostou: fraldas, papel higiênico, espelhos." },
};

const ALIASES: Record<string, string> = {
  "plástico": "plastico", "papelão": "papel", "papelao": "papel", "jornal": "papel",
  "alumínio": "metal", "aluminio": "metal", "lata": "metal", "aço": "metal",
  "orgânico": "organico", "comida": "organico", "eletrônico": "eletronico",
  "pilha": "eletronico", "bateria": "eletronico", "remédio": "perigoso", "oleo": "perigoso", "óleo": "perigoso",
};

export function destinoDe(material: string): Destino {
  const chave = ALIASES[material.trim().toLowerCase()] ?? material.trim().toLowerCase();
  const d = DESTINOS[chave];
  if (!d) throw new Error(`material desconhecido: "${material}". Conhecidos: ${Object.keys(DESTINOS).join(", ")}`);
  return d;
}

export interface LinhaItem extends Destino { nome: string; peso_g: number; contaminado: boolean; destinoFinal: string; }
export interface Resumo {
  itens: number;
  pesoTotalKg: number;
  pesoReciclavelKg: number;
  taxaDesvioPct: number;
  co2EvitadoKg: number;
  porLixeira: { lixeira: string; corHex: string; pesoKg: number; itens: number }[];
  linhas: LinhaItem[];
  agua: { litrosDia: number; pessoas: number; porPessoa: number; metaONU: number; leitura: string } | null;
  dicas: string[];
}

const r2 = (v: number): number => Math.round(v * 100) / 100;

export function analisa(e: Entrada): Resumo {
  if (!e || !Array.isArray(e.itens) || e.itens.length === 0) throw new Error("informe itens[] com pelo menos um item");
  const linhas: LinhaItem[] = e.itens.map((it, i) => {
    if (!it.nome || !(it.peso_g > 0)) throw new Error(`itens[${i}]: nome e peso_g > 0 são obrigatórios`);
    const d = destinoDe(it.material);
    const contaminado = Boolean(it.contaminado);
    // Material reciclável contaminado (ex.: papel com óleo) vira rejeito.
    const destinoFinal = contaminado && d.reciclavel && d.material !== "orgânico"
      ? "cinza (lixo comum) — contaminado, não recicla" : d.lixeira;
    return { ...d, nome: it.nome, peso_g: it.peso_g, contaminado, destinoFinal };
  });
  const pesoTotal = linhas.reduce((s, l) => s + l.peso_g, 0);
  const reciclavel = linhas.filter((l) => l.reciclavel && !l.contaminado).reduce((s, l) => s + l.peso_g, 0);
  const co2 = linhas.filter((l) => l.reciclavel && !l.contaminado)
    .reduce((s, l) => s + (l.peso_g / 1000) * l.co2EvitadoKgPorKg, 0);
  const mapa = new Map<string, { lixeira: string; corHex: string; pesoKg: number; itens: number }>();
  for (const l of linhas) {
    const chave = l.destinoFinal;
    const atual = mapa.get(chave) ?? { lixeira: chave, corHex: l.corHex, pesoKg: 0, itens: 0 };
    atual.pesoKg = r2(atual.pesoKg + l.peso_g / 1000);
    atual.itens += 1;
    mapa.set(chave, atual);
  }
  let agua: Resumo["agua"] = null;
  if (e.consumo_agua_litros_dia !== undefined) {
    const pessoas = e.pessoas ?? 1;
    if (!(e.consumo_agua_litros_dia > 0) || !(pessoas > 0)) throw new Error("consumo_agua_litros_dia e pessoas devem ser > 0");
    const porPessoa = r2(e.consumo_agua_litros_dia / pessoas);
    const metaONU = 110; // referência da ONU: 110 L/pessoa/dia
    const leitura = porPessoa <= metaONU
      ? `dentro da referência da ONU (${metaONU} L/pessoa/dia) — parabéns, mantenha!`
      : `${r2(porPessoa - metaONU)} L/pessoa/dia acima da referência da ONU (${metaONU} L) — banhos mais curtos e conserto de vazamentos rendem muito`;
    agua = { litrosDia: e.consumo_agua_litros_dia, pessoas, porPessoa, metaONU, leitura };
  }
  const dicas: string[] = [];
  if (linhas.some((l) => l.contaminado)) dicas.push("Item contaminado perde a reciclagem: separe restos de comida antes de descartar embalagens.");
  if (linhas.some((l) => l.material === "eletrônico")) dicas.push("Eletrônicos e pilhas: junte numa caixa e leve ao ecoponto uma vez por mês.");
  if (linhas.some((l) => l.material === "orgânico")) dicas.push("Orgânicos são ~metade do lixo doméstico: uma composteira pequena resolve e vira adubo.");
  dicas.push("Reduza antes de reciclar: sacola reutilizável, garrafa própria e comprar a granel cortam o problema na origem.");
  return {
    itens: linhas.length,
    pesoTotalKg: r2(pesoTotal / 1000),
    pesoReciclavelKg: r2(reciclavel / 1000),
    taxaDesvioPct: r2((reciclavel / pesoTotal) * 100),
    co2EvitadoKg: r2(co2),
    porLixeira: [...mapa.values()].sort((a, b) => b.pesoKg - a.pesoKg),
    linhas, agua, dicas,
  };
}

// Tempo de decomposição aproximado (didático, ordens de grandeza).
export const DECOMPOSICAO: Record<string, string> = {
  "papel": "3 a 6 meses",
  "tecido de algodão": "6 meses a 1 ano",
  "madeira pintada": "13 anos",
  "chiclete": "5 anos",
  "lata de alumínio": "200 a 500 anos",
  "plástico": "mais de 400 anos",
  "vidro": "mais de 1 milhão de anos (na prática, não se decompõe)",
  "borracha": "tempo indeterminado",
};
