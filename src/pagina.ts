// Página: lixeiras seletivas coloridas em cartões de vidro, acento verde-lima.
export const PAGINA = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 189 · Meio Ambiente Essencial</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:#f2fbe9;background:radial-gradient(900px 500px at 90% -10%,#1d4d1a,transparent),radial-gradient(700px 500px at -10% 110%,#123d2a,transparent),#07120a;min-height:100vh}
.wrap{max-width:1180px;margin:0 auto;padding:34px 22px 60px}
.eyebrow{color:#b6f34d;font-weight:800;letter-spacing:.18em;font-size:13px}
h1{font-size:50px;margin:6px 0 4px}.sub{color:#a9c79a;font-size:18px;margin:0 0 20px}
.pills{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:22px}
.pill{border:1px solid #3f6b2e;background:rgba(24,48,20,.55);color:#dcf5c4;padding:9px 18px;border-radius:999px;font-weight:700;cursor:pointer}
.pill.on{background:#b6f34d;color:#173004;border-color:#b6f34d}
.lixeiras{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px}
.lixeira{border-radius:26px;padding:20px;background:rgba(20,40,18,.55);border:1px solid rgba(182,243,77,.25);backdrop-filter:blur(10px);text-align:center}
.tampa{height:16px;border-radius:8px;margin:0 -6px 10px}
.corpo{border-radius:14px 14px 22px 22px;padding:18px 8px 22px;color:#0b1a05}
.corpo b{font-size:38px;display:block}.corpo span{font-weight:800}
.rotulo{color:#a9c79a;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:13px}
.card{background:rgba(20,40,18,.55);border:1px solid rgba(182,243,77,.25);border-radius:26px;padding:24px;backdrop-filter:blur(10px);margin-top:20px}
.big{font-size:88px;font-weight:900;line-height:1;color:#b6f34d}
.nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-top:16px}
.num{background:rgba(10,26,10,.7);border-radius:20px;padding:16px}.num b{font-size:32px;display:block}
textarea{width:100%;min-height:150px;background:#0a1a08;color:#eaf7d8;border:1px solid #3f6b2e;border-radius:16px;padding:14px;font-family:ui-monospace,monospace}
button.acao{background:#b6f34d;color:#173004;border:0;padding:13px 24px;border-radius:999px;font-weight:900;cursor:pointer;font-size:16px}
pre{white-space:pre-wrap;background:#0a1a08;border-radius:16px;padding:16px;color:#dcf5c4}
</style></head><body><div class="wrap">
<div class="eyebrow">ARA 189 · FUNDAMENTOS &amp; APRENDIZADO</div>
<h1>Meio Ambiente Essencial</h1>
<p class="sub">Reciclagem, água e consumo responsável — cada resíduo na lixeira certa, sem sair da sua máquina.</p>
<nav class="pills"><button class="pill on" onclick="demo()">Faxina de sábado</button><button class="pill" onclick="document.getElementById('entrada').focus()">Analisar meu lixo</button></nav>
<div class="lixeiras" id="lixeiras"></div>
<section class="card"><div class="rotulo">Desviado do aterro</div>
<div class="big"><span id="taxa">—</span>%</div>
<div class="nums">
<div class="num"><span class="rotulo">Peso total</span><b id="total">—</b></div>
<div class="num"><span class="rotulo">Reciclável/compostável</span><b id="reciclavel">—</b></div>
<div class="num"><span class="rotulo">CO₂ evitado (est.)</span><b id="co2">—</b></div>
<div class="num"><span class="rotulo">Água por pessoa/dia</span><b id="agua">—</b></div>
</div><p id="leitura" style="color:#dcf5c4;font-size:17px"></p></section>
<section class="card"><h2>Analisar itens (JSON)</h2>
<textarea id="entrada"></textarea>
<p><button class="acao" onclick="analisar()">Separar</button></p>
<pre id="saida">Carregando a faxina de sábado…</pre></section>
</div>
<script>
function mostra(r){
 document.getElementById('taxa').textContent=String(r.taxaDesvioPct).replace('.',',');
 document.getElementById('total').textContent=String(r.pesoTotalKg).replace('.',',')+' kg';
 document.getElementById('reciclavel').textContent=String(r.pesoReciclavelKg).replace('.',',')+' kg';
 document.getElementById('co2').textContent=String(r.co2EvitadoKg).replace('.',',')+' kg';
 document.getElementById('agua').textContent=r.agua?String(r.agua.porPessoa).replace('.',',')+' L':'—';
 document.getElementById('leitura').textContent=r.agua?('Água: '+r.agua.leitura+'.'):'';
 var box=document.getElementById('lixeiras'); box.innerHTML='';
 r.porLixeira.forEach(function(l){
  var d=document.createElement('div'); d.className='lixeira';
  d.innerHTML='<div class="tampa" style="background:'+l.corHex+'"></div><div class="corpo" style="background:'+l.corHex+'"><b>'+String(l.pesoKg).replace('.',',')+' kg</b><span>'+l.lixeira+'</span></div><p class="rotulo">'+l.itens+' item(ns)</p>';
  box.appendChild(d);});
 document.getElementById('saida').textContent='Dicas:\n- '+r.dicas.join('\n- ');
}
function demo(){fetch('/api/demo').then(function(r){return r.json()}).then(function(j){
 document.getElementById('entrada').value=JSON.stringify(j.entrada,null,2); mostra(j.resumo);});}
function analisar(){fetch('/api/analisar',{method:'POST',headers:{'Content-Type':'application/json'},body:document.getElementById('entrada').value})
 .then(function(r){return r.json()}).then(function(j){
  if(j.erro){document.getElementById('saida').textContent='Erro: '+j.erro;return;} mostra(j);});}
demo();
</script></body></html>
`;
