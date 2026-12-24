/* POST /api/meta-event: recebe o evento do quiz e repassa na hora pra API de Conversões da Meta.
   Variáveis no Cloudflare: META_CAPI_TOKEN (secret) e, só na prévia, META_TEST_EVENT_CODE. */
const PIXEL='1673613384499515';
const API='https://graph.facebook.com/v25.0/'+PIXEL+'/events';
const OFERTA={content_ids:['vdgrksf'],content_type:'product',value:39.9,currency:'BRL'}; // igual em quiz/meta.js
/* só os eventos do quiz. InitiateCheckout e Purchase são da Cakto e nunca entram por aqui */
const EVENTOS={PageView:null,QuizStart:null,Lead:null,ViewContent:OFERTA,ClickCheckout:OFERTA};
const PROD=/^(www\.)?roteiropersonalizado\.com$/;
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const COOKIE=/^fb\.[0-9]\.\d{10,13}\.[\w.-]{1,1100}$/;
const vazioOu=re=>v=>v===undefined||v===''||(typeof v==='string'&&re.test(v));
const REGRAS={
 event_name:v=>typeof v==='string'&&Object.hasOwn(EVENTOS,v),
 event_id:v=>typeof v==='string'&&UUID.test(v),
 event_time:v=>Number.isInteger(v)&&v>0,
 event_source_url:v=>typeof v==='string'&&v.length<=4096,
 consent:v=>typeof v==='boolean',
 external_id:v=>typeof v==='string'&&UUID.test(v),
 fbp:vazioOu(COOKIE),fbc:vazioOu(COOKIE),ph:vazioOu(/^[0-9a-f]{64}$/)};

/* limite por IP, na memória de cada servidor do Cloudflare. A regra de rate limit do painel complementa */
const LIMITE=30,JANELA=60e3,vistos=new Map();
function passou(ip,agora){
 if(vistos.size>5000)for(const [k,v] of vistos)if(agora-v.t>JANELA)vistos.delete(k);
 const v=vistos.get(ip);if(!v||agora-v.t>JANELA){vistos.set(ip,{t:agora,n:1});return true}
 return ++v.n<=LIMITE}

const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const diz=(status,corpo)=>new Response(JSON.stringify(corpo),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
const log=o=>console.log(JSON.stringify({meta:o})); // nunca registrar IP, identificador, URL, corpo ou token

async function manda(corpo){
 for(let vez=1;;vez++){
  try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:corpo,signal:AbortSignal.timeout(5000)});
   if(r.status<500||vez===2)return{status:r.status,...await r.json().catch(()=>({}))}}
  catch(e){if(vez===2)return{status:0}}}} // repetir é seguro: a Meta descarta o event_id repetido

export async function onRequest({request,env}){
 const url=new URL(request.url),h=request.headers,ip=h.get('CF-Connecting-IP')||'',agora=Date.now();
 if(request.method!=='POST')return diz(405,{erro:'metodo'});
 if(h.get('Origin')!==url.origin)return diz(403,{erro:'origem'});
 if(!/^application\/json\b/i.test(h.get('Content-Type')||''))return diz(415,{erro:'formato'});
 if(!passou(ip,agora))return diz(429,{erro:'limite'});
 if(+h.get('Content-Length')>8192)return diz(413,{erro:'tamanho'});
 let e;try{const t=await request.text();if(t.length>8192)return diz(413,{erro:'tamanho'});e=JSON.parse(t)}catch(x){return diz(400,{erro:'json'})}
 if(!e||typeof e!=='object'||Array.isArray(e))return diz(400,{erro:'json'});
 for(const k in e)if(!Object.hasOwn(REGRAS,k))return diz(400,{erro:'campo'});
 for(const k in REGRAS)if(!REGRAS[k](e[k]))return diz(400,{erro:k});
 let pagina;try{pagina=new URL(e.event_source_url)}catch(x){}
 if(!pagina||pagina.origin!==url.origin||!/^\/quiz(\/|$)/.test(pagina.pathname))return diz(400,{erro:'event_source_url'});
 if(!e.consent)return diz(403,{erro:'consentimento'});

 /* produção nunca usa código de teste; a prévia só envia com ele */
 const prod=PROD.test(url.hostname),teste=prod?'':env.META_TEST_EVENT_CODE;
 if(!env.META_CAPI_TOKEN){log({evento:e.event_name,erro:'sem META_CAPI_TOKEN'});return diz(503,{erro:'token'})}
 if(!prod&&!teste){log({evento:e.event_name,erro:'sem META_TEST_EVENT_CODE'});return diz(503,{erro:'codigo_de_teste'})}

 const s=Math.floor(agora/1000),user={client_user_agent:h.get('User-Agent')||'',external_id:[await sha(e.external_id)]};
 if(ip)user.client_ip_address=ip;
 if(e.fbp)user.fbp=e.fbp;
 if(e.fbc)user.fbc=e.fbc;
 if(e.ph)user.ph=[e.ph];
 if(request.cf&&request.cf.country==='BR')user.country=[await sha('br')];
 const dado={event_name:e.event_name,event_id:e.event_id,action_source:'website',event_source_url:e.event_source_url,
  event_time:Math.abs(s-e.event_time)<=300?e.event_time:s, // relógio errado no aparelho: vale a hora do servidor
  user_data:user};
 if(EVENTOS[e.event_name])dado.custom_data=EVENTOS[e.event_name];
 const r=await manda(JSON.stringify({data:[dado],...(teste&&{test_event_code:teste}),access_token:env.META_CAPI_TOKEN}));
 const ok=r.events_received===1;
 log({evento:e.event_name,status:r.status,ok,...(!ok&&{codigo:r.error?.code,sub:r.error?.error_subcode}),trace:r.fbtrace_id||r.error?.fbtrace_id});
 return diz(ok?200:502,{ok,...(!prod&&{trace:r.fbtrace_id||r.error?.fbtrace_id,codigo:r.error?.code})})}
