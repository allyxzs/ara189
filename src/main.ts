import { readFileSync } from "node:fs";
import { analisa, destinoDe, DECOMPOSICAO, VERSAO } from "./nucleo.ts";
import { textoDemo, textoResumo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { serve } from "./servidor.ts";

const [comando, arg] = process.argv.slice(2);
try {
  switch (comando) {
    case "--version": case "versao": console.log(`ara189 ${VERSAO}`); break;
    case "demo": process.stdout.write(textoDemo()); break;
    case "analisar": {
      if (!arg) { console.error("informe o arquivo JSON"); process.exit(2); }
      console.log("ARA 189 · Meio Ambiente Essencial");
      process.stdout.write(textoResumo(analisa(JSON.parse(readFileSync(arg, "utf-8")))));
      break;
    }
    case "material": {
      if (!arg) { console.error("informe o material (papel, plastico, vidro, metal, organico, eletronico…)"); process.exit(2); }
      const d = destinoDe(arg);
      console.log(`${d.material}: lixeira ${d.lixeira} (cor ${d.cor}). ${d.orientacao}`);
      break;
    }
    case "decomposicao":
      console.log("Tempo de decomposição aproximado (ordens de grandeza didáticas):");
      for (const [k, v] of Object.entries(DECOMPOSICAO)) console.log(`  - ${k}: ${v}`);
      break;
    case "grafico": process.stdout.write(graficoSVG()); break;
    case "serve": serve(); break;
    default:
      console.log(`ARA 189 · Meio Ambiente Essencial ${VERSAO}`);
      console.log("Uso: ara189 demo | analisar exemplo/residuos.json | material vidro | decomposicao | grafico | serve | --version");
      if (comando) process.exit(2);
  }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
