# ARA 189 — Meio Ambiente Essencial (TypeScript, Node 22+)
.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara189 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara189 demo

grafico:
	./bin/ara189 grafico > assets/grafico.svg

serve:
	./bin/ara189 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara189 grafico > /tmp/ara189-grafico-check.svg
	diff assets/grafico.svg /tmp/ara189-grafico-check.svg
	./bin/ara189 demo > /dev/null
	./bin/ara189 analisar exemplo/residuos.json > /dev/null
	./bin/ara189 material vidro > /dev/null

clean:
	rm -rf node_modules dist
