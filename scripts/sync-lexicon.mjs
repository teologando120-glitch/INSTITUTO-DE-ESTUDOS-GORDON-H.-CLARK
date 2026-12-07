import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';

const fromRoot = name => fileURLToPath(new URL('../'+name, import.meta.url));
const {documentedLexicon: rows, lexRelations: relations, lexId} = vm.runInNewContext(
  fs.readFileSync(fromRoot('glossary-data.js'),'utf8')+'\n;({documentedLexicon,lexRelations,lexId})'
);
const esc = v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const catalogue=new Map(rows.map(row=>[lexId(row),row]));
if(catalogue.size!==rows.length||catalogue.has(''))throw Error('Identificadores duplicados ou vazios.');
for (const [id, links] of Object.entries(relations))
  for (const key of [id,...links])
    if (!catalogue.has(key))throw Error('Remissão sem verbete: '+key);
const sort=(a,b)=>a[0].localeCompare(b[0],'pt-BR');
const href=u=>esc(u.startsWith('#')?'/'+u:u);
const link=(u,label)=>'<a href="'+href(u)+'">'+esc(label)+'</a>';
const douma='https://www.douglasdouma.com/2016/09/28/elements-of-gordon-clarks-theory-of-knowledge/';
function render(row) {
  const [pt,en,dpt,den,ref,note,primary,diagram,,verified,more,area]=row;
  const id=lexId(row);
  const related=[...new Set(relations[id]||[])].map(x=>catalogue.get(x)).sort(sort);
  let sources;
  if(primary||verified){
    sources='<p>'+esc(ref)+'<br>'+esc(note)+'</p>';
    if(primary)sources+='<p>'+link(primary,'Consultar fonte')+'</p>';
    else sources+='<p>Acesso digital público integral não confirmado.</p>';
  } else sources='<p>Douma, edição portuguesa, p. '+esc(ref)+'<br>Referência indicada por Douma: '+esc(note)+'</p><p>'+link(douma,'Consultar Douma')+'</p>';
  if(more?.length)sources+='<ul>'+more.map(([u,label])=>'<li>'+link(u,label)+'</li>').join('')+'</ul>';
  if(id==='nestorianismo'&&!more?.some(([u])=>u==='#encyclopedia/nestorianismo-clark'))sources+='<p>'+link('#encyclopedia/nestorianismo-clark','Ler estudo na Enciclopédia')+'</p>';
  const refs=id==='uniao-hipostatica'?['CFW VIII, § 2; Clark, Artigos sobre a CFW, cap. 10.','Clark, A Encarnação, cap. 8, pp. 40–45; cap. 9, pp. 46–47.','Robbins, complemento editorial, p. 47.','Crampton e Talbot, 2014, pp. 10–11.']:null;
  return '<article id="lex-'+id+'" data-glossary-key="'+esc(pt+' '+en)+'"><details class="lex-static-entry"><summary><h2>'+esc(pt)+' <small lang="en">('+esc(en)+')</small></h2></summary><div class="lex-static-content">'+
    (area?'<p class="lex-static-area">Área: '+esc(area[0])+'</p>':'')+
    '<p>'+esc(dpt)+'</p><p lang="en">'+esc(den)+'</p>'+
    (diagram?.length?'<details><summary>Diagrama explicativo</summary><figure class="lex-diagram"><div class="lex-root">'+esc(pt)+'</div><div class="lex-stem"></div><div class="lex-branches">'+diagram.map((s,i)=>'<div>'+esc(s)+(refs?.[i]?'<br><small>'+esc(refs[i])+'</small>':'')+'</div>').join('')+'</div><figcaption>Esquema editorial, não demonstração.</figcaption></figure></details>':'')+
    '<section class="lex-source"><h3>Referências documentais</h3>'+sources+'</section>'+
    (related.length?'<nav class="lex-related" aria-label="Referências cruzadas"><h3>Ver também</h3><div>'+related.map(x=>'<a href="#lex-'+lexId(x)+'">'+esc(x[0])+'</a>').join('')+'</div><small>Relações temáticas editoriais, não equivalências ou deduções.</small></nav>':'')+
    '</div></details></article>';
}
const letters=[...new Set([...catalogue.keys()].map(id=>id[0]))].sort();
const alphabet='<button type="button" data-glossary-letter="" aria-pressed="true">Todos</button>'+letters.map(l=>'<button type="button" aria-label="Letra '+l.toUpperCase()+'" data-glossary-letter="'+l+'" aria-pressed="false">'+l.toUpperCase()+'</button>').join('');
const p=fromRoot('lexico.html');
const current=fs.readFileSync(p,'utf8');
const nav=current.match(/<nav aria-label="Seções de pesquisa">[\s\S]*?<\/nav>/)?.[0];
if(!nav)throw Error('Navegação institucional não localizada.');
const header='<header><a href="/">Instituto de Estudos Gordon H. Clark</a><button type="button" data-theme-toggle class="glossary-theme" hidden><span aria-hidden="true">◐</span> <span class="theme-label">Modo escuro</span></button></header>';
const main='<main id="glossario" data-glossary-view><h1>Léxico filosófico clarkiano</h1><p>Definições documentadas de filosofia, lógica e teologia. Cada ficha distingue sua síntese editorial das fontes citadas. Os diagramas são recursos de leitura, não demonstrações.</p><p><a href="/#glossary">Abrir o glossário no portal</a></p>'+
  '<div class="glossary-controls" data-glossary-controls hidden><label for="lex-static-query">Pesquisar verbetes</label><input id="lex-static-query" type="search" data-glossary-query placeholder="Ex.: Logos, bivalência, graça comum"><div class="glossary-alphabet" role="group" aria-label="Filtrar pela letra inicial">'+alphabet+'</div></div>'+
  '<p class="lex-count" aria-live="polite" data-glossary-count="verbetes encontrados">'+rows.length+' verbetes encontrados</p><p data-glossary-empty hidden>Nenhum verbete corresponde à busca. Tente outra palavra ou selecione Todos.</p>'+
  '<div class="lex-static-list">'+[...rows].sort(sort).map(render).join('\n')+'</div>'+nav+'</main>';
const addition='<link rel="stylesheet" href="/glossary-ui.css"><script src="/editorial-theme.js"></script><script src="/glossary-ui.js" defer></script>'+
  '<style id="lex-static-layout">:root{--bg:#f6f3eb;--ink:#263746;--card:#fffdf9;--line:#d6cbb6;color-scheme:light}html[data-color-theme="dark"]{--bg:#101b25;--ink:#e8e5dc;--card:#192b39;--line:#52616b;color-scheme:dark}body{background:var(--bg);color:var(--ink)}body>header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem}body>header button[hidden]{display:none}main{max-width:980px;padding:1.5rem clamp(1rem,5vw,3rem) 2rem}.lex-static-entry summary{cursor:pointer;min-height:44px;line-height:1.5;padding:.7rem .9rem;box-sizing:border-box}.lex-static-entry summary>h2{display:inline;font-size:1.13rem;font-weight:600}.lex-static-entry summary small{font-size:.8em;font-weight:400}.lex-static-list>article{border:1px solid var(--line);border-radius:.5rem;padding:0;margin:.4rem 0;background:var(--card)}.lex-static-content{padding:0 clamp(.8rem,3vw,1.3rem) 1rem}.lex-static-content [lang=en]{border-inline-start:2px solid var(--line);padding-inline-start:.7rem}.lex-static-area{font:600 .85rem/1.45 system-ui,sans-serif}.lex-static-content a{overflow-wrap:anywhere}.lex-source h3{font-size:1rem;margin-bottom:.25rem}main>nav{margin-top:2.4rem}</style>';
let output=current.replace(/<header>[\s\S]*?<\/header>/,()=>header).replace(/<main\b[^>]*>[\s\S]*?<\/main>/,()=>main);
if(!output.includes('id="lex-static-layout"'))output=output.replace('</head>',()=>addition+'</head>');
if(process.argv.includes('--check')){
  if(output!==current)throw Error('O HTML estático precisa ser regenerado.');
} else fs.writeFileSync(p,output);
console.log(rows.length+' verbetes; '+Object.keys(relations).length+' entradas com remissões.');
