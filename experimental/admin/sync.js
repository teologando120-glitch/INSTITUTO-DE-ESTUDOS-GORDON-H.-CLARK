"use strict";
(function(root){
const ORIGIN="https://institutogordonclark.pages.dev";
const clone=x=>JSON.parse(JSON.stringify(x));
const slug=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
function extract(html){const marker="const documentedLexicon=",start=html.indexOf(marker),end=html.indexOf(";const lexRelations=",start);if(start<0||end<=start)throw Error("Estrutura do léxico não localizada");const rows=JSON.parse(html.slice(start+marker.length,end));if(!Array.isArray(rows)||!rows.length||rows.length>10000||rows.some(x=>!Array.isArray(x)||x.length<6||x.slice(0,6).some(v=>typeof v!=="string"||!v.trim())))throw Error("Campos do léxico incompatíveis");const ids=rows.map(x=>slug(x[0]));if(ids.some(x=>!x)||new Set(ids).size!==rows.length)throw Error("Identificadores duplicados ou inválidos");return rows;}
async function read(path){const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);try{const r=await fetch(ORIGIN+path,{credentials:"omit",cache:"no-store",redirect:"follow",signal:c.signal});if(new URL(r.url).origin!==ORIGIN)throw Error("Redirecionamento fora do portal");if(!r.ok)return {state:"failure",detail:"HTTP "+r.status,body:null};return {state:"ok",detail:"HTTP "+r.status,body:await r.text()};}catch(e){return {state:"unknown",detail:e.name==="AbortError"?"Tempo limite no navegador":"Consulta pelo navegador bloqueada ou indisponível (rede/CORS)",body:null};}finally{clearTimeout(timer)}}
let rootRequest;
function publicHome(){return rootRequest??=read("/");}
async function merge(base,rows){const b=clone(base);if(rows.length<b.collections.lexicon.length)throw Error("Portal ainda apresenta menos verbetes que a base administrativa; atualização recusada");const prev=new Map(b.collections.lexicon.map(x=>[slug(x.raw[0]),x]));if([...prev.keys()].some(k=>!rows.some(x=>slug(x[0])===k)))throw Error("Portal omite verbete existente; requer revisão manual");if(JSON.stringify(rows)===JSON.stringify(b.collections.lexicon.map(x=>x.raw)))return {base:b,source:"live",detail:"Léxico conferido no portal público"};b.collections.lexicon=rows.map(raw=>{const key=slug(raw[0]);return prev.has(key)?{...prev.get(key),raw}:{id:"lexicon-public-"+key,state:"baseline",raw}});const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(rows)));const hash=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,"0")).join("");b.sourceCommit=(b.metadata.lexiconBaseCommit||b.sourceCommit.split("+lex-")[0])+"+lex-sha256-"+hash;b.metadata.lexiconSourceBlob="live-sha256-"+hash;b.metadata.lexiconSourceDate=new Date().toISOString();return {base:b,source:"live",detail:"Léxico atualizado a partir da versão pública"};}
let loaded;
async function load(){return loaded??=(async()=>{const base=clone(root.IEGHC_BASELINE);if(location.protocol==="file:"||["localhost","127.0.0.1"].includes(location.hostname))return {base,source:"snapshot",detail:"Cópia sincronizada do repositório (modo local)"};try{const r=await publicHome();if(r.state!=="ok")throw Error(r.detail);return await merge(base,extract(r.body));}catch(e){return {base,source:"snapshot",detail:"Cópia do repositório de 02/12/2026; sincronização ao vivo não confirmada. "+e.message};}})();}
const validators=[
["Portal público","/",s=>s.includes("function render()")&&s.includes("edition-radar.js")&&s.includes("function platoDossier()")],
["Biblioteca e glossário","/",s=>s.includes("function catalog()")&&s.includes("function dossierSearch(")&&extract(s).length>0],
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
async function diagnose(){rootRequest=read("/");const results=await Promise.all(validators.map(async([name,path,validate])=>{const r=await(path==="/"?rootRequest:read(path));if(r.state!=="ok")return {name,state:r.state,detail:r.detail+" · navegador"};try{return {name,state:validate(r.body)?"ok":"failure",detail:validate(r.body)?"HTTP e estrutura conferidos · navegador":"Estrutura incompatível · navegador"}}catch{return {name,state:"failure",detail:"Estrutura incompatível · navegador"}}}));return {checkedAt:new Date().toISOString(),results};}
root.IEGHC_SYNC={load,extract,merge,diagnose,validators};
})(window);
