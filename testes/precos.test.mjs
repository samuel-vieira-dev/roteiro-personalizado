// o que o quiz promete de economia tem que bater com os preços medidos
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const pagina=readFileSync('quiz/index.html','utf8'),g={};g.self=g;vm.createContext(g);
vm.runInContext(pagina.match(/<script id="core">([\s\S]*?)<\/script>/)[1],g);vm.runInContext(readFileSync('quiz/stories.js','utf8'),g);
const {RE,Stories:St}=g,c=RE.CITIES.gramado;let z=5;
const rnd=()=>{z=(z*1103515245+12345)%2147483648;return z/2147483648},um=l=>l[Math.floor(rnd()*l.length)],alguns=(l,p)=>l.filter(()=>rnd()<p);
const interesses=['mirantes','neve','museus','cafe','criancas','aventura','aquatico','carros','vinho','oliva','natal','compras'];
test('todo preço medido é de um lugar do quiz, e o cupom sempre baixa',()=>{for(const [n,[de,por]] of Object.entries(RE.PRECO)){assert.ok(c.places.some(p=>p.n===n),n);assert.ok(por<de,n)}});
test('a economia mostrada é a soma dos cupons, e só aparece quando paga o guia',()=>{let com=0;for(let i=0;i<4000;i++){const profile=um(['casal','familia','amigos','melhor','solo']);
 const a={profile,days:um([1,2,3,4,5,6,7,8]),month:um([1,2,3,4,5,6,7,8,9,10,11,12]),interests:alguns(interesses,.3),fear:um(['furada','clima']),pace:um([1,2,3]),budget:um([1,2,3,4]),avoid:alguns(['height','caro'],.2),booked:rnd()<.1?Object.keys(RE.PRECO):alguns(Object.keys(RE.PRECO),.1)};
 if(['familia','amigos'].includes(profile))a.people=um([3,4,5]);
 const r=RE.plan('gramado',a),E=St.economia(r),no=new Set(r.days.flatMap(d=>[d.items.manha,d.items.tarde]).filter(p=>p&&!r.booked.has(p.n)));
 const real=(E.no?[...no]:[...E.itens]).reduce((t,p)=>t+(RE.PRECO[p.n]?RE.PRECO[p.n][0]-RE.PRECO[p.n][1]:0),0)*r.ppl;
 assert.ok(E.valor<=real&&real-E.valor<5,JSON.stringify(a));assert.equal(E.ok,E.valor>=40);assert.ok(E.itens.every(p=>!r.booked.has(p.n)));com+=E.ok;
 assert.equal(r.total,r.days.reduce((t,d)=>t+['manha','tarde'].reduce((x,k)=>{const p=d.items[k];return p&&!r.booked.has(p.n)?x+RE.paga(p)*r.ppl:x},0),0));
 if(!E.ok)assert.doesNotMatch(JSON.stringify(St.pacote(r,a,''))+St.cada(39.9,r.days.length,E),/economizar|a menos/)}
 assert.ok(com>3000)});
