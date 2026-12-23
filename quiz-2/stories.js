/* Stories do resultado: transforma o roteiro gerado (RE.plan) em telas cheias.
   Tudo que aparece aqui sai das respostas ou do roteiro; nada é fixo por cliente. */
self.Stories=(()=>{
const {casa,objTags,PROFILES,MONTHS}=self.RE;
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=n=>'R$ '+Math.round(n).toLocaleString('pt-BR');
const mes=m=>MONTHS[m-1].toLowerCase();
const baixa=t=>t.charAt(0).toLowerCase()+t.slice(1);

/* foto e frase de cada parada. real:1 = a foto é do próprio lugar; sem isso a tela avisa "foto ilustrativa" */
const P={
 'Centro de Gramado a pé':{f:'st/centro',real:1,t:'Um passeio a pé pelo centro de Gramado'},
 'Lago Negro':{f:'st/lago',real:1,t:'Uma volta no Lago Negro'},
 'Catedral de Pedra, em Canela':{f:'st/catedral',real:1,t:'A Catedral de Pedra, em Canela'},
 'Parque do Caracol':{f:'st/caracol',real:1,t:'A Cascata do Caracol, com 131 metros'},
 'Bondinhos Aéreos – Parques da Serra':{f:'cascata',real:1,t:'O vale visto dos Bondinhos Aéreos'},
 'Skyglass Canela':{f:'aventura',t:'O vale sob os pés, no Skyglass'},
 'Snowland':{f:'neve',t:'Brincar na neve do Snowland'},
 'Mini Mundo':{f:'miniatura',t:'Uma cidade inteira em miniatura, no Mini Mundo'},
 'Terra Mágica Florybal':{f:'chocolate',t:'O mundo do chocolate na Terra Mágica Florybal'},
 'Dreamland Museu de Cera':{f:'st/centro',t:'As figuras de cera do Dreamland'},
 'Fábricas de chocolate e lojas de malha':{f:'chocolate',t:'Chocolate, degustação e malhas sem pressa'},
 'Café colonial':{f:'cafe-colonial',t:'Uma mesa farta de café colonial'},
 'Natal Luz':{f:'natal',t:'As luzes do Natal Luz'},
 'Bento Gonçalves: Vale dos Vinhedos e Maria Fumaça':{f:'vinicola',t:'Um dia entre os vinhedos de Bento Gonçalves'},
 'Alpen Park, em Canela':{f:'aventura',t:'Aventura no Alpen Park'},
 'Tarde de spa':{f:'spa',t:'Uma tarde de spa'},
 'Hortênsias de Gramado e Canela':{f:'st/hortensias',real:1,t:'Caminhos floridos de hortênsias'},
 'Fondue':{f:'fondue',t:'Fondue pra fechar a noite'},
 'Jantar e chocolate quente na Rua Coberta':{f:'st/rua-coberta',real:1,t:'Chocolate quente na Rua Coberta'},
 'Galeto ou massas em Canela':{f:'familia-mesa',t:'Galeto ou massas em Canela'},
 'Jantar à luz de velas':{f:'jantar',t:'Um jantar à luz de velas'},
 'Cervejaria artesanal':{f:'cervejaria',t:'Chope da Serra numa cervejaria artesanal'},
 'Noite de vinhos no centro':{f:'romantico',t:'Uma noite de vinhos no centro'},
 'Espetáculo noturno do Natal Luz':{f:'natal',t:'O espetáculo noturno do Natal Luz'}};
const info=p=>P[p.n]||(p.special?{f:'jantar',t:p.n}:{f:'descanso',t:'Um tempo livre, do seu jeito'});
const FOCO={fondue:'fondue',jantar:'jantar romântico',cafe:'café colonial',chocolate:'chocolates',natal:'Natal Luz',neve:'parques de neve',tematico:'parques temáticos',mirantes:'cascatas e mirantes',aventura:'aventura',vinho:'vinícolas',cerveja:'cervejarias',compras:'malhas e outlets',centro:'o centro a pé',spa:'spa e descanso',hortensias:'hortênsias e jardins'};

const PERFIL={
 casal:{capa:'st/igreja',fala:'Vamos em casal',voz:'vocês',res:'Seu roteiro a dois',post:'Gramado a dois',bg:'#17332b',item:'com o jantar de cada noite'},
 familia:{capa:'st/centro',fala:'Vamos em família',voz:'vocês',res:'Seu roteiro em família',post:'Gramado em família',bg:'#7d1f33',item:'com passeios que funcionam pras crianças'},
 amigos:{capa:'st/caracol',fala:'Vou com amigos',voz:'vocês',res:'O roteiro da turma',post:'Gramado com a turma',bg:'#1c3f5c',item:'com o custo pro grupo todo'},
 melhor:{capa:'st/lago',fala:'Vamos na melhor idade',voz:'vocês',res:'Seu roteiro',post:'Gramado sem pressa',bg:'#2b4a37',item:'no ritmo que você escolheu'},
 solo:{capa:'st/catedral',fala:'Vou só eu',voz:'você',res:'Seu roteiro solo',post:'Gramado do meu jeito',bg:'#26345a',item:'com tudo já em ordem'}};
const perfil=a=>{const p=PERFIL[a.profile]||PERFIL.casal;return a.profile==='melhor'&&a.pace===3?{...p,post:'Gramado completo'}:p};

/* por que a parada está no roteiro. Só devolve motivo que os dados confirmam. */
function motivos(p,a,booked){const o=[];
 if(p.special)return ['Porque é a data especial da viagem'];
 if(booked&&booked.has(p.n))o.push('Porque você já comprou');
 for(const i of a.interests||[])if(casa(p,i))o.push('Porque você marcou '+FOCO[i]);
 const ot=objTags(a.objective);
 if(a.objective&&p.tags.some(t=>ot.includes(t)))o.push(/pedido/i.test(a.objective)?'Porque você planeja um pedido especial':'Porque você quer '+baixa(a.objective.split(':')[0]));
 if(p.months&&a.month&&p.months.includes(a.month))o.push(p.tags.includes('hortensias')?'Porque '+mes(a.month)+' é época de hortênsia':'Porque só acontece nessa época do ano');
 if(p.cost===0&&a.fear==='furada')o.push('Porque é grátis e segura o orçamento');
 if(p.indoor&&a.fear==='clima')o.push('Porque é coberto e funciona até com chuva');
 if(a.profile==='familia'&&p.kids)o.push('Porque funciona bem com crianças');
 if(p.tags.includes('classico')&&a.visits===1)o.push('Porque é um clássico da primeira viagem');
 if(p.lvl&&p.lvl<=(a.budget||2))o.push('Porque cabe no gasto que você escolheu');
 if(livre(p))return [a.pace===1?'Porque você escolheu um ritmo tranquilo':'Pra repetir o que mais gostou ou só descansar'];
 if(!o.length)o.push('Porque foi o que melhor encaixou nas suas respostas');
 return o}

const livre=p=>!p.special&&!p.lvl&&!P[p.n];
const paradas=d=>['manha','tarde','noite'].filter(k=>d.items[k]&&d.items[k].n!=='Continuação do passeio').map(k=>({k,p:d.items[k]}));
/* o dia que mais combina com as respostas; chegada e volta só entram quando não há outro */
function melhorDia(r,a){const n=r.days.length;let c=r.days;if(n>2)c=c.slice(1,-1);
 const v=d=>paradas(d).reduce((t,{p})=>t+(livre(p)?0:1+((a.interests||[]).some(i=>casa(p,i))?2:0)+(p.tags.some(x=>objTags(a.objective).includes(x))?2:0)+(info(p).real?.5:0)+(p.special?1:0)),0);
 return c.slice().sort((x,y)=>v(y)-v(x)||x.i-y.i)[0]}
/* quanto do dia fica aberto: viagem curta mostra menos, pra não entregar o roteiro todo */
const abertas=(r,a)=>{const n=r.days.length,d=melhorDia(r,a),t=paradas(d);return{d,ver:t.slice(0,n===1?1:n===2?2:3),resto:t.slice(n===1?1:n===2?2:3)}};
function comMotivo(lista,a,booked){const ja=new Set();return lista.map(x=>{const m=motivos(x.p,a,booked);const e=m.find(t=>!ja.has(t))||m[0];ja.add(e);return{...x,why:e}})}
function hora(d,k,p,a){if(d.full&&k==='manha')return p.early?'6h30':'7h30';if(k==='manha')return'9h';if(k==='tarde')return p.pm?'16h30':(d.i===0&&(a.arr==='almoco'||a.arr==='tarde')?'15h':'14h');return'19h30'}

/* o número que responde à preocupação */
function numeros(r,a){
 const todas=r.days.flatMap(d=>['manha','tarde'].map(k=>d.items[k]).filter(p=>p&&P[p.n]));
 const gratis=todas.filter(p=>p.cost===0),
  mix=r.days.filter(d=>!d.full&&d.items.manha&&d.items.tarde&&d.items.manha.area&&d.items.tarde.area&&d.items.manha.area!==d.items.tarde.area).length;
 return{gratis,mix,juntos:r.days.length-mix,todas}}
function diagnostico(r,a){const N=numeros(r,a),v=perfil(a).voz,n=r.days.length,solo=v==='você';
 const D={
 furada:{risco:'O risco da sua viagem: pagar caro pelo que não combina com '+v,
  t:N.gratis.length>1?N.gratis.length+' paradas lindas. R$ 0 de ingresso.':'O preço de cada passeio, antes de você sair de casa.',
  x:N.gratis.length>1?'Você não quer gastar com furada. O roteiro mostra o que é grátis e quanto custa o resto.':'Você não quer gastar com furada. O roteiro mostra o custo previsto de cada dia.',ps:N.gratis.length>1?N.gratis:N.todas},
 clima:{risco:'O risco da sua viagem: perder um dia por causa da chuva',t:r.planB.length+' opções cobertas se o tempo virar.',x:'Você se preocupa com a chuva. Dá pra trocar o passeio na hora, sem perder o dia.',ps:r.planB},
 frustrar:{risco:'O risco da sua viagem: um roteiro que agrada só uma pessoa',t:a.pace===1?'1 passeio por dia, sem correria.':a.pace===3?'O máximo que cabe, dia por dia.':'2 passeios por dia, com tempo pra curtir.',x:'Você quer que todo mundo goste. Dá pra trocar qualquer passeio que não combine com o grupo.',ps:N.todas},
 logistica:{risco:'O risco da sua viagem: passar o dia indo e voltando',t:N.mix?N.juntos+' de '+n+' dias numa cidade só.':n>1?'Cada dia numa cidade só.':'Seu dia numa cidade só.',x:'Você não quer perder tempo com deslocamento. Juntamos as paradas por cidade.',ps:N.todas}};
 return{...(D[a.fear]||D.furada),...{gratis:N.gratis.length}}}

const fotosUnicas=(ps,n)=>{const f=new Set(),o=[];for(const p of ps){const i=info(p);if(f.has(i.f))continue;f.add(i.f);o.push(p);if(o.length===n)break}return o};
const cada=(preco,ppl)=>ppl>1?'Menos de R$ '+Math.ceil(preco/ppl+.001)+' pra cada um, pagamento único':'Pagamento único, sem mensalidade';
const periodo=a=>{if(!a.date)return a.month?MONTHS[a.month-1]:'';const i=new Date(a.date.y,a.date.m-1,a.date.d),f=new Date(a.date.y,a.date.m-1,a.date.d+(a.days||1)-1);
 return a.days===1?i.getDate()+' de '+mes(a.date.m):i.getMonth()===f.getMonth()?i.getDate()+' a '+f.getDate()+' de '+mes(a.date.m):i.getDate()+' de '+mes(a.date.m)+' a '+f.getDate()+' de '+mes(f.getMonth()+1)};
const dias=n=>n+(n>1?' dias':' dia');

const CORACAO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.5A5 5 0 0 1 22 8c0 4-3 7.5-10 13z"/></svg>';
function telas({a,r,preco,img}){
 const pf=perfil(a),n=r.days.length,nome=a.name?esc(a.name):'',u=f=>`url('${img(f)}')`,o=[],per=periodo(a);
 // 1. contagem
 let big=n,resto=(n>1?'dias em Gramado':'dia em Gramado')+(nome?', '+nome:'');
 if(a.date){const h=new Date(),f=Math.round((new Date(a.date.y,a.date.m-1,a.date.d)-new Date(h.getFullYear(),h.getMonth(),h.getDate()))/864e5);
  if(f>0){big=f;resto=(f>1?'dias':'dia')+' pra '+(pf.voz==='você'?'sua viagem':'viagem de vocês')+(nome?', '+nome:'')}}
 o.push({d:5500,h:`<div class="bg" style="background-image:${u(pf.capa)}"></div><div class="sh"></div><div class="t"><h1><span class="big">${big}</span>${resto}</h1><p style="--i:1">Gramado e Canela${per?', '+per.toLowerCase():''}</p></div>`});
 // 2. espelho
 const med={furada:'Sem gastar com furada',clima:'E se chover?',frustrar:'Todo mundo tem que gostar',logistica:'Sem perder tempo na estrada'}[a.fear];
 const f=[pf.fala,a.visits===1?'É a primeira vez':a.visits?'Já conhecemos Gramado'.replace('conhecemos',pf.voz==='você'?'conheço':'conhecemos'):'',a.objective?'Quero '+(/pedido/i.test(a.objective)?'fazer um pedido especial':baixa(a.objective.split(':')[0])):'',med].filter(Boolean);
 o.push({d:7500,h:`<div class="bg" style="background-image:${u('st/lago')};--dx:1%"></div><div class="sh esc"></div><div class="t"><div class="say">${f.map((x,i)=>`<span style="--n:${i}">${esc(x)}</span>`).join('')}</div><h2 style="--i:12">Você contou. A gente montou em cima disso.</h2></div>`});
 // 3. diagnóstico
 const D=diagnostico(r,a),ms=fotosUnicas(D.ps,4),il=ms.some(p=>!info(p).real);
 o.push({d:7000,cor:pf.bg,h:`<div class="mos m${ms.length}">${ms.map((p,i)=>`<div style="--n:${i};background-image:${u(info(p).f)}"><span>${esc(p.n.split(':')[0].replace(' a pé','').replace(', em Canela','').replace(' – Parques da Serra',''))}</span></div>`).join('')}</div><div class="t"><h2 style="--i:5">${esc(D.t)}</h2><p style="--i:6">${esc(D.x)}</p>${il?'<small style="--i:6">Algumas fotos são ilustrativas.</small>':''}</div>`});
 // 4 a 6. o dia
 const A=abertas(r,a),pe={manha:0,tarde:1,noite:2};
 comMotivo(A.ver,a,r.booked).forEach(({k,p,why})=>{const i=info(p),pg=r.booked.has(p.n);
  o.push({d:6500,sol:pe[k],h:`<div class="bg ${i.f==='st/lago'?'lago':''}" style="background-image:${u(i.f)};--dx:${pe[k]-1}%"></div><div class="sh p${pe[k]}"></div><div class="t"><div><span class="hr">${hora(A.d,k,p,a)}</span>${pg?'<span class="free">já comprado</span>':p.cost===0&&P[p.n]?'<span class="free">grátis</span>':p.cost?`<span class="free">cerca de ${brl(p.cost)} por pessoa</span>`:''}</div><h2 style="--i:1">${esc(i.t)}</h2><p class="why" style="--i:3">${CORACAO}<span>${esc(why)}</span></p>${i.real?'':'<small style="--i:3">Foto ilustrativa.</small>'}</div>`})});
 // 7. o que falta
 const falta=[...A.resto.map(({k,p})=>({l:{manha:'De manhã',tarde:'À tarde',noite:'À noite'}[k],p})),...r.days.filter(d=>d!==A.d).map(d=>{const t=paradas(d);const m=t.find(x=>!livre(x.p)&&info(x.p).real)||t.find(x=>!livre(x.p))||t[0];return{l:'Dia '+(d.i+1),p:m&&m.p}})];
 const usadas=new Set(A.ver.map(x=>info(x.p).f)),alt=['st/igreja','st/caracol','st/catedral-noite','st/centro','st/hortensias','st/lago'],lq=[];
 for(const x of falta){let g=x.p?info(x.p).f:'';if(g==='st/catedral')g='st/catedral-noite';if(!g||usadas.has(g))g=alt.find(z=>!usadas.has(z))||'st/igreja';usadas.add(g);lq.push({l:x.l,f:g})}
 const mostra=lq.length>3?[lq[0],lq[Math.floor(lq.length/2)],lq[lq.length-1]]:lq,k=n-1;
 if(mostra.length)o.push({d:0,cor:pf.bg,h:`<div class="fan f${mostra.length}">${mostra.map((x,i)=>`<div style="--n:${i};background-image:${u(x.f)}"><b>${x.l}</b></div>`).join('')}</div><div class="t"><h2 style="--i:5">${n===1?'E o seu dia ainda não acabou':'Este foi só um dos seus '+n+' dias'}</h2><p style="--i:6">${n===1?'O resto já está montado':k===1?'O outro já está montado':'Os outros '+k+' já estão montados'}, com horário, custo previsto e opção pra chuva.</p></div>`});
 // 8. cartão-postal e oferta
 const selo=a.date?(a.days===1?a.date.d:periodo(a).split(' de ')[0].replace(' a ','<br>a '))+'<br>'+mes(a.date.m).slice(0,3):dias(n).replace(' ','<br>');
 o.push({d:0,claro:1,h:`<div class="card" style="background-image:${u(pf.capa)}"><span class="stamp">${selo}</span><div><h2>${esc(pf.post)}</h2><p>${nome?'Viagem de '+nome+', ':''}${dias(n)}</p></div></div><div class="buy"><p><b>R$ ${preco.toFixed(2).replace('.',',')}</b>${cada(preco,r.ppl)}</p><button class="go2" data-st="buy">Quero meu roteiro completo</button><button class="lk" data-st="plan">Ver os detalhes do plano</button></div>`});
 return o}

function abre(op){
 const T=telas(op),N=T.length,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const seta=d=>`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
 const el=document.createElement('div');el.className='st-room';el.style.background=perfil(op.a).bg;
 el.innerHTML=`<button class="side" data-st="prev" aria-label="Tela anterior">${seta('M15 5l-7 7 7 7')}</button>
 <main class="stage" aria-label="Stories do seu roteiro"><div class="st-top"><div class="bars" aria-hidden="true">${T.map(()=>'<i></i>').join('')}</div><div class="st-row"><b>${op.a.name?'Viagem de '+esc(op.a.name):'Sua viagem'}</b><button class="ic2" data-st="pause" aria-label="Pausar">${seta('M9 6v12M15 6v12')}</button><button class="skip" data-st="plan">Ver meu plano</button></div></div>
 <button class="tap tp" aria-label="Voltar uma tela"></button><button class="tap tn" aria-label="Avançar uma tela"></button>
 ${T.map(t=>`<section class="s${t.claro?' cream':''}"${t.cor?` style="background:${t.cor}"`:''}>${t.h}</section>`).join('')}
 <div class="arc" data-p="0" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-4 105 Q50 -62 104 105" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="2 6" vector-effect="non-scaling-stroke"/></svg><div class="sun"></div></div></main>
 <button class="side" data-st="next" aria-label="Próxima tela">${seta('M9 5l7 7-7 7')}</button>`;
 document.body.append(el);document.documentElement.classList.add('st-on');
 const q=x=>el.querySelector(x),S=[...el.querySelectorAll('.s')],B=[...el.querySelectorAll('.bars i')],stage=q('.stage'),pause=q('[data-st=pause]');
 let i=0,timer=0,left=0,since=0,paused=false,held=false,downAt=0,vivo=true;
 const dur=()=>calm?0:T[i].d;
 const run=ms=>{clearTimeout(timer);left=ms;since=Date.now();if(ms)timer=setTimeout(()=>show(i+1),ms)};
 const hold=on=>{if(!dur())return;stage.classList.toggle('paused',on);if(on){clearTimeout(timer);left-=Date.now()-since}else run(Math.max(left,300))};
 const icone=v=>{pause.setAttribute('aria-label',v?'Continuar':'Pausar');pause.querySelector('path').setAttribute('d',v?'M8 5l11 7-11 7z':'M9 6v12M15 6v12')};
 function show(k){if(!vivo)return;i=Math.max(0,Math.min(N-1,k));paused=false;icone(false);stage.classList.remove('paused');
  S.forEach((s,x)=>{s.classList.toggle('on',x===i);s.inert=x!==i});
  B.forEach((b,x)=>{b.className='';void b.offsetWidth;b.className=x<i?'done':x===i?'now'+(dur()?'':' still'):'';b.style.setProperty('--d',T[i].d+'ms')});
  const arc=q('.arc'),sol=T[i].sol!==undefined;arc.classList.toggle('on',sol);if(sol)arc.dataset.p=T[i].sol;
  stage.classList.toggle('light',!!T[i].claro);pause.hidden=!dur();q('.skip').hidden=i===N-1;
  q('.side[data-st=prev]').disabled=i===0;q('.side[data-st=next]').disabled=i===N-1;
  op.track&&op.track('story_'+(i+1)+(i===N-1?'_oferta':''));run(T[i].d&&!calm?T[i].d:0)}
 function fecha(){vivo=false;clearTimeout(timer);removeEventListener('keydown',tecla);document.removeEventListener('visibilitychange',vis);document.documentElement.classList.remove('st-on');el.remove()}
 const tecla=e=>{if(e.target.closest&&e.target.closest('.modal'))return;if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)},vis=()=>{if(!paused)hold(document.hidden)};
 // segurar pausa; toque curto navega
 for(const [c,d] of [['.tp',-1],['.tn',1]]){const b=q(c),up=()=>{if(held){held=false;hold(false)}};
  b.onpointerdown=()=>{downAt=Date.now();if(!paused){held=true;hold(true)}};b.onpointerup=b.onpointercancel=b.onpointerleave=up;
  b.onclick=e=>{if(e.detail&&Date.now()-downAt>350)return;show(i+d)};b.oncontextmenu=e=>e.preventDefault()}
 el.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;const x=b.dataset.st;
  if(x==='prev')show(i-1);if(x==='next')show(i+1);if(x==='pause'){const v=!paused;hold(v);paused=v;icone(v)}
  if(x==='buy')op.comprar();if(x==='plan'){op.track&&op.track(i===N-1?'abriu_plano':'pulou_stories');fecha();op.plano()}});
 addEventListener('keydown',tecla);document.addEventListener('visibilitychange',vis);show(0);return fecha}

/* baixa as fotos enquanto a tela "montando" aparece */
function prepara(op){const h=telas(op).map(t=>t.h).join('');[...new Set([...h.matchAll(/url\('([^']+)'\)/g)].map(m=>m[1]))].forEach(u=>{new Image().src=u})}
return{abre,prepara,telas,diagnostico,numeros,abertas,comMotivo,motivos,hora,info,perfil,periodo,cada,dias,melhorDia}})();
