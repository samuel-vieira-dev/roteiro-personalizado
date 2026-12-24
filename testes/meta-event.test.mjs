// node --test testes/*.test.mjs
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
import {onRequest} from '../functions/api/meta-event.js';
const sha=t=>createHash('sha256').update(t).digest('hex');
const SITE='https://roteiropersonalizado.com',ID='3f0c2a4e-1111-4222-8333-444455556666',VIS='9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d';
const base=()=>({event_name:'PageView',event_id:ID,event_time:Math.floor(Date.now()/1000),event_source_url:SITE+'/quiz/?utm_source=meta',consent:true,external_id:VIS,fbp:'fb.1.1700000000000.1234567890',fbc:'fb.1.1700000000000.IwAR0abc_-x',ph:''});
let n=0,enviados=[],logs=[],resposta=()=>Response.json({events_received:1,fbtrace_id:'T'});
globalThis.fetch=async(u,o)=>{enviados.push({u,b:JSON.parse(o.body)});return resposta()};
console.log=x=>logs.push(x);
async function pede(corpo,{host=SITE,env={META_CAPI_TOKEN:'SEGREDO'},ip='10.0.0.'+(++n),metodo='POST',h={}}={}){
 enviados=[];logs=[];
 const r=new Request(host+'/api/meta-event',{method:metodo,headers:{Origin:host,'Content-Type':'application/json','User-Agent':'UA','CF-Connecting-IP':ip,...h},...(metodo==='POST'&&{body:typeof corpo==='string'?corpo:JSON.stringify(corpo)})});
 r.cf={country:'BR'};return onRequest({request:r,env})}

test('repassa com os dados de correspondência',async()=>{const e={...base(),event_name:'Lead',ph:sha('5551999998888')};
 assert.equal((await pede(e,{ip:'189.1.1.1'})).status,200);const {u,b}=enviados[0],d=b.data[0];
 assert.ok(!u.includes('SEGREDO'));assert.equal(b.test_event_code,undefined);
 assert.equal(d.event_id,ID);assert.equal(d.event_time,e.event_time);assert.equal(d.action_source,'website');assert.equal(d.event_source_url,e.event_source_url);assert.equal(d.custom_data,undefined);
 assert.deepEqual(d.user_data,{client_user_agent:'UA',external_id:[sha(VIS)],client_ip_address:'189.1.1.1',fbp:e.fbp,fbc:e.fbc,ph:[e.ph],country:[sha('br')]})});
test('oferta vem do servidor, em BRL',async()=>{for(const event_name of ['ViewContent','ClickCheckout']){await pede({...base(),event_name});assert.deepEqual(enviados[0].b.data[0].custom_data,{content_ids:['vdgrksf'],content_type:'product',value:39.9,currency:'BRL'})}});
test('recusa Purchase, InitiateCheckout e qualquer outro evento',async()=>{for(const event_name of ['Purchase','InitiateCheckout','toString','__proto__','']){assert.equal((await pede({...base(),event_name})).status,400);assert.equal(enviados.length,0)}});
test('recusa sem consentimento',async()=>{assert.equal((await pede({...base(),consent:false})).status,403);assert.equal(enviados.length,0)});
test('recusa campo a mais, telefone cru e URL de fora',async()=>{for(const x of [{custom_data:{a:1}},{email:'a@b.c'},{ph:'5551999998888'},{event_source_url:'https://outro.com/quiz/'},{event_source_url:SITE+'/x'},{external_id:'x'},{event_id:'1'},{fbc:'abc'}]){assert.equal((await pede({...base(),...x})).status,400,JSON.stringify(x));assert.equal(enviados.length,0)}
 for(const c of ['{','[]','null'])assert.equal((await pede(c)).status,400)});
test('recusa outra origem, método, formato e corpo grande',async()=>{
 assert.equal((await pede(base(),{h:{Origin:'https://outro.com'}})).status,403);
 assert.equal((await pede(null,{metodo:'GET'})).status,405);
 assert.equal((await pede(base(),{h:{'Content-Type':'text/plain'}})).status,415);
 assert.equal((await pede('"'+'a'.repeat(9000)+'"')).status,413)});
test('limita por IP',async()=>{let r;for(let i=0;i<31;i++)r=await pede(base(),{ip:'7.7.7.7'});assert.equal(r.status,429);assert.equal((await pede(base())).status,200)});
test('código de teste: nunca em produção, obrigatório na prévia',async()=>{
 await pede(base(),{env:{META_CAPI_TOKEN:'t',META_TEST_EVENT_CODE:'TEST1'}});assert.equal(enviados[0].b.test_event_code,undefined);
 const host='https://eventos-meta.x.pages.dev',e={...base(),event_source_url:host+'/quiz/'};
 assert.equal((await pede(e,{host})).status,503);assert.equal(enviados.length,0);
 assert.equal((await pede(e,{host,env:{META_CAPI_TOKEN:'t',META_TEST_EVENT_CODE:'TEST1'}})).status,200);assert.equal(enviados[0].b.test_event_code,'TEST1')});
test('hora errada do aparelho vira a do servidor',async()=>{await pede({...base(),event_time:1600000000});assert.ok(Math.abs(enviados[0].b.data[0].event_time-Date.now()/1000)<5)});
test('erro da Meta: repete uma vez no 5xx e o log não leva dado pessoal',async()=>{const antes=resposta;resposta=()=>Response.json({error:{code:2,message:'x'}},{status:500});
 const e={...base(),ph:sha('1')};assert.equal((await pede(e,{ip:'189.9.9.9'})).status,502);assert.equal(enviados.length,2);resposta=antes;
 const l=logs.join();for(const x of ['SEGREDO','189.9.9.9',VIS,e.ph,e.fbp,'/quiz'])assert.ok(!l.includes(x),x)});
test('pixel, oferta e preço iguais nos dois lados',()=>{const a=readFileSync('quiz/meta.js','utf8'),b=readFileSync('functions/api/meta-event.js','utf8'),i=readFileSync('quiz/index.html','utf8');
 for(const re of [/PIXEL='(\d+)'/,/OFERTA=(\{.*?\})/])assert.equal(a.match(re)[1],b.match(re)[1]);
 assert.equal(+i.match(/preco:([\d.]+)/)[1],39.9);assert.ok(i.includes('pay.cakto.com.br/vdgrksf'))});
