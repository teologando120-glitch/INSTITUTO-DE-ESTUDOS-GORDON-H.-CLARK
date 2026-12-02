const ORIGIN="https://institutogordonclark.pages.dev";
const checks=[
["Portal público","/",s=>s.includes("function render()")&&s.includes("edition-radar.js")&&s.includes("function platoDossier()")],
["Biblioteca e glossário","/",s=>s.includes("function catalog()")&&s.includes("documentedLexicon")&&s.includes("function dossierSearch(")],
["Radar bibliográfico","/edition-radar.js",s=>{const a=JSON.parse(s.slice(s.indexOf("{"),s.lastIndexOf("}")+1));return Array.isArray(a.records)&&a.records.length>0&&new Set(a.records.map(x=>x.id)).size===a.records.length&&a.records.every(x=>x.id&&x.title&&x.work&&a.languages.includes(x.language)&&["published","independent","partial","announced","investigating"].includes(x.status));}],
["Dados principais","/data.js",s=>s.trim().length>100&&!/^\s*</.test(s)],
["Dossiês","/research-dossier.js",s=>s.includes("GHC_RESEARCH")],
["Acervo local","/local-corpus.js",s=>s.trim().length>100&&!/^\s*</.test(s)],
["Índice analítico","/analytical-index.js",s=>s.trim().length>100&&!/^\s*</.test(s)],
["Manifesto PWA","/manifest.json",s=>{const m=JSON.parse(s);return !!m.name&&Array.isArray(m.icons)&&m.icons.length>0}],
["Service worker","/sw.js",s=>s.includes("edition-radar.js")&&s.includes("caches.open")],
["Logotipo","/logo-classico.svg",s=>s.includes("<svg")],
["QR Code institucional","/pix-institucional.svg",s=>s.includes("<svg")]
];
const headers={"Content-Type":"application/json; charset=utf-8","Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff"};
export async function onRequestGet(){const results=await Promise.all(checks.map(async ([name,path,validate])=>{const t=Date.now();const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),8000);try{const response=await fetch(ORIGIN+path,{signal:controller.signal,redirect:"follow",headers:{"Cache-Control":"no-cache"},cf:{cacheTtl:0}});if(new URL(response.url).origin!==ORIGIN)return {name,state:"unknown",detail:"Redirecionamento fora do portal · servidor",ms:Date.now()-t};if(!response.ok)return {name,state:"failure",detail:"HTTP "+response.status+" · servidor",ms:Date.now()-t};const body=await response.text();let valid=false;try{valid=!!validate(body)}catch{}return {name,state:valid?"ok":"failure",detail:valid?"Resposta e conteúdo esperado conferidos":"Conteúdo ausente ou incompatível",ms:Date.now()-t};}catch(e){return {name,state:"unknown",detail:e.name==="AbortError"?"Tempo limite · servidor":"Subconsulta bloqueada ou indisponível · servidor",ms:Date.now()-t};}finally{clearTimeout(timeout)}}));return new Response(JSON.stringify({checkedAt:new Date().toISOString(),results}),{headers});}
