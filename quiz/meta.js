/* Pixel e API de Conversões da Meta, origem do anúncio e consentimento.
   Cada evento sai pelo navegador (fbq) e pelo servidor (/api/meta-event) com o mesmo event_id, e a Meta conta um só.
   InitiateCheckout e Purchase são da Cakto: nunca enviar daqui. */
{
const PIXEL='1673613384499515';
const OFERTA={content_ids:['vdgrksf'],content_type:'product',value:39.9,currency:'BRL'}; // igual em functions/api/meta-event.js e CFG.preco
const PADRAO=['PageView','Lead','ViewContent'],COM_OFERTA=['ViewContent','ClickCheckout'];
const CAMPOS=['src','sck','utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid'];

const le=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const grava=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const json=k=>{try{return JSON.parse(le(k))||{}}catch(e){return{}}};
const PROD=/^(www\.)?roteiropersonalizado\.com$/.test(location.hostname);
/* fora do domínio oficial só envia com ?meta=teste no link, pra visita na prévia não sujar o dataset */
const LIGADO=PROD||(()=>{const t=/[?&]meta=teste\b/.test(location.search);try{if(t)sessionStorage.setItem('re-meta-teste','1');return t||sessionStorage.getItem('re-meta-teste')==='1'}catch(e){return t}})();

const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(+c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>+c/4).toString(16)); // iPhone antigo não tem randomUUID

/* ---------- origem: vale a primeira chegada com parâmetros ---------- */
const origem=(()=>{const g=json('re-origem');if(CAMPOS.some(k=>g[k]))return g;
 const q=new URLSearchParams(location.search),o={};
 for(const k of CAMPOS){const v=q.get(k);if(v&&v.length<=(k==='fbclid'?1000:300))o[k]=v} // fbclid cortado não serve pra nada
 if(Object.keys(o).length){o.ts=Date.now();grava('re-origem',JSON.stringify(o))}
 return o})();

/* ---------- consentimento ---------- */
let escolha=json('re-consentimento').mkt; // true, false ou undefined (ainda não respondeu)
let visitante='',tel='',pagina=false,oferta=false;
const pode=()=>LIGADO&&escolha===true;

/* ---------- cookies da Meta ---------- */
const cookie=n=>(document.cookie.match('(?:^|; )'+n+'=([^;]*)')||[])[1]||'';
const poe=(n,v,dias=90)=>{document.cookie=`${n}=${v};path=/;max-age=${dias*86400};SameSite=Lax${PROD?';domain=roteiropersonalizado.com':''}${location.protocol==='https:'?';Secure':''}`};
/* cria _fbp e _fbc antes do primeiro evento, pra ele já sair completo nos dois canais; o pixel reaproveita os que existem */
function cookies(){
 if(!cookie('_fbp'))poe('_fbp','fb.1.'+Date.now()+'.'+Math.floor(1e9+Math.random()*9e9));
 const novo=new URLSearchParams(location.search).get('fbclid')||'',atual=cookie('_fbc'),id=novo||(atual?'':origem.fbclid||'');
 if(id&&!atual.includes('.'+id))poe('_fbc','fb.1.'+(id===origem.fbclid&&origem.ts||Date.now())+'.'+id)}

/* ---------- pixel ---------- */
function carrega(){
 if(!visitante){visitante=le('re-visitante')||uuid();grava('re-visitante',visitante)}
 tel=tel||le('re-lead')||'';
 cookies();
 if(self.fbq){atualiza();fbq('consent','grant');return}
 !function(f,b,e,v,n,t,s){n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
  n.disablePushState=true; // o quiz mexe no endereço sem trocar de página; sem isto sairia PageView a mais
  t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('set','autoConfig',false,PIXEL); // desliga o envio automático do texto dos botões, que aqui são as respostas da pessoa
 fbq('init',PIXEL,quem())}
const quem=()=>({external_id:visitante,...(tel&&{ph:tel})});
/* o pixel só aceita dados novos num segundo init se os atuais estiverem vazios. Se a Meta mudar isso, o telefone ainda vai pelo servidor */
const atualiza=()=>{const p=self.fbq.instance&&self.fbq.instance.pixelsByID&&self.fbq.instance.pixelsByID[PIXEL];if(p)p.userData={};fbq('init',PIXEL,quem())};

function evento(nome){
 if(!pode())return;
 try{const id=uuid(),dados=COM_OFERTA.includes(nome)?OFERTA:{};
 fbq(PADRAO.includes(nome)?'track':'trackCustom',nome,dados,{eventID:id});
 fetch('/api/meta-event',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({
  event_name:nome,event_id:id,event_time:Math.floor(Date.now()/1000),event_source_url:location.href,consent:true,
  external_id:visitante,fbp:cookie('_fbp'),fbc:cookie('_fbc'),ph:tel})}).catch(()=>{})}catch(e){}} // medir nunca pode travar o quiz
const inicio=()=>{if(!pode())return;carrega();if(!pagina){pagina=true;evento('PageView')}};

const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');

self.RM={
 evento,origem,
 get escolha(){return escolha},get ativo(){return pode()},
 /* chamado quando a pessoa confirma o WhatsApp já validado; o número nunca sai do aparelho, só o hash */
 async lead(numero){const h=await sha('55'+String(numero).replace(/\D/g,''));tel=h;
  if(!pode()||le('re-lead')===h)return;grava('re-lead',h);atualiza();evento('Lead')},
 oferta(){if(!oferta&&pode()){oferta=true;evento('ViewContent')}},
 recomeca(){oferta=false},
 responde(sim){escolha=!!sim;grava('re-consentimento',JSON.stringify({v:1,mkt:escolha,em:new Date().toISOString()}));
  if(sim)return inicio();
  if(self.fbq)fbq('consent','revoke');
  poe('_fbp','',0);poe('_fbc','',0);visitante='';grava('re-visitante',null);grava('re-lead',null);
  if(origem.fbclid){delete origem.fbclid;grava('re-origem',JSON.stringify(origem))}},
 /* link da Cakto: não troca o que já veio no link e não leva dado pessoal. Sem consentimento, vai só a campanha */
 checkout(base){const u=new URL(base),p=u.searchParams;
  for(const k of CAMPOS)if(origem[k]&&!p.has(k)&&(k!=='fbclid'||pode()))p.set(k,origem[k]);
  if(pode()&&visitante&&!p.has('sck'))p.set('sck',visitante);
  return u.href}};
inicio();
}
