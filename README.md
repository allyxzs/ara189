# ARA 189 · Meio Ambiente Essencial

![Demonstração do ARA 189](assets/demo.gif)

<p align="center"><img src="assets/logo.svg" width="96" alt="Logo do ARA 189"></p>

> **Cada resíduo na lixeira certa — e a conta da água na mesa.**

**Reciclagem, água e consumo responsável** com as cores oficiais da coleta seletiva brasileira (CONAMA 275/2001): informe os itens e o peso, e o ARA 189 diz para qual lixeira cada um vai, quanto você desvia do aterro, o CO₂ evitado estimado e como está seu consumo de água por pessoa frente à referência da ONU.

Local e privado por desenho: roda só na sua máquina, em `127.0.0.1:1890`, sem rede externa, sem CDN, sem telemetria e sem dependências além da biblioteca padrão. Nenhum dado sai do seu computador.

## O que ele faz

- Destino por material com cor da lixeira e orientação prática (`material vidro` → verde).
- Item reciclável contaminado (caixa de pizza engordurada) é rebaixado a rejeito — como na vida real.
- Taxa de desvio do aterro, peso por lixeira e CO₂ evitado estimado por material.
- Água: litros/pessoa/dia comparados à referência de 110 L da ONU, com leitura direta.
- Tabela de tempos de decomposição (`decomposicao`) para ensinar por que separar importa.
- Interface escura premium, acento verde-lima, lixeiras seletivas coloridas em cartões de vidro.

## Demonstração (saída real, determinística e offline)

A demo usa dados fictícios fixos e data de referência fixa (2026-12-16), então a saída é sempre a mesma:

```text
Demonstração determinística (dados fictícios, referência 2026-12-16)
ARA 189 · Meio Ambiente Essencial — faxina de sábado de uma família de 4
Separação: 8 itens · 9.75 kg no total · 8.55 kg desviados do aterro (87.69%)
CO₂ evitado estimado: 6.91 kg (fatores didáticos por material)
Por lixeira:
  - marrom: 3.1 kg (1 item(ns))
  - verde: 2.4 kg (1 item(ns))
  - azul: 1.8 kg (1 item(ns))
  - cinza (lixo comum): 0.9 kg (1 item(ns))
  - vermelha: 0.65 kg (1 item(ns))
  - amarela: 0.42 kg (1 item(ns))
  - cinza (lixo comum) — contaminado, não recicla: 0.3 kg (1 item(ns))
  - ponto de coleta especial: 0.18 kg (1 item(ns))
Água: 620 L/dia para 4 pessoa(s) = 155 L/pessoa/dia — 45 L/pessoa/dia acima da referência da ONU (110 L) — banhos mais curtos e conserto de vazamentos rendem muito
Dicas:
  - Item contaminado perde a reciclagem: separe restos de comida antes de descartar embalagens.
  - Eletrônicos e pilhas: junte numa caixa e leve ao ecoponto uma vez por mês.
  - Orgânicos são ~metade do lixo doméstico: uma composteira pequena resolve e vira adubo.
  - Reduza antes de reciclar: sacola reutilizável, garrafa própria e comprar a granel cortam o problema na origem.
```

## A interface

![Print da interface do ARA 189](assets/print.png)

## Gráfico

Gerado pelo próprio código (comando `grafico`), byte a byte determinístico — o `make check` confere com `diff`:

![Gráfico do ARA 189](assets/grafico.svg)

## Como rodar

```sh
./bin/ara189 demo
./bin/ara189 analisar exemplo/residuos.json
./bin/ara189 material vidro
./bin/ara189 serve
```

Depois abra <http://127.0.0.1:1890> no navegador. Para parar, `Ctrl+C`.

## API JSON (só localhost)

- `GET /api/health` → `{"ok":true,"agente":"ara189","porta":1890}`
- `GET /api/demo` → entrada fictícia + resumo
- `POST /api/analisar` → corpo como `exemplo/residuos.json`, devolve o resumo

## Testes

```sh
make check
```

Testes TypeScript (`node --test`) cobrem cores da coleta seletiva, aliases, desvio/contaminação da demo, água por pessoa, validações, determinismo e o servidor (health, página, demo, POST válido/inválido).

## Privacidade

- Servidor preso a `127.0.0.1:1890` — não escuta na rede local nem na internet.
- Zero dependências externas, zero chamadas de rede, zero telemetria.
- Os dados que você digita ficam na memória do processo e somem ao fechar.

> **Ressalva honesta:** fatores de CO₂ evitado e tempos de decomposição são ordens de grandeza didáticas, não inventário de emissões. Regras de coleta variam por cidade — confirme os dias e materiais aceitos com a prefeitura/cooperativa local.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
