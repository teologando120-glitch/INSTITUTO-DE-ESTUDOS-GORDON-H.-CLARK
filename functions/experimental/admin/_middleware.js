import cloudflareAccessPlugin from "@cloudflare/pages-plugin-cloudflare-access";
import {accessConfig,identityAllowed,readOnly} from "./access-policy.js";
const privacy={"Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer"};
const deny=(code,msg)=>new Response(msg,{status:code,headers:{...privacy,"Content-Type":"text/plain; charset=utf-8"}});
async function boundary(ctx){try{const response=await ctx.next();const h=new Headers(response.headers);for(const [k,v] of Object.entries(privacy))h.set(k,v);return new Response(response.body,{status:response.status,statusText:response.statusText,headers:h});}catch{return deny(503,"Área administrativa indisponível. Verifique a configuração de acesso.");}}
async function authenticate(ctx){if(!readOnly(ctx.request.method))return deny(405,"Gravação remota não habilitada.");const config=accessConfig(ctx.env);if(!config)return deny(503,"Área administrativa ainda não configurada. Nenhum acesso online autorizado.");return cloudflareAccessPlugin({domain:config.domain,aud:config.aud})(ctx);}
async function authorize(ctx){if(!identityAllowed(ctx.data,accessConfig(ctx.env)))return deny(403,"Identidade não autorizada.");return ctx.next();}
export const onRequest=[boundary,authenticate,authorize];