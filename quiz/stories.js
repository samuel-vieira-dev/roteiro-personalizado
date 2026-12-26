/* Abertura e stories do resultado: transforma o roteiro gerado (RE.plan) em telas cheias.
   Tudo que aparece aqui sai das respostas ou do roteiro; nada é fixo por cliente. */
self.Stories=(()=>{
const {casa,objTags,nivel,efetivo,cheio,comCupom,poupado,PROFILES,MONTHS}=self.RE;
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* o nome da pessoa na tela: escondido nas gravações do Clarity, como a política de privacidade promete */
const chama=n=>`<bdi data-clarity-mask="true">${esc(n)}</bdi>`;
const brl=n=>'R$ '+Math.round(n).toLocaleString('pt-BR');
const mes=m=>MONTHS[m-1].toLowerCase();
const baixa=t=>t.charAt(0).toLowerCase()+t.slice(1);
const NATAL=[11,12,1];

/* Imagem e frase de cada parada.
   v = vídeo (midia/v/nome.mp4 + nome.jpg)   f = foto (midia/f/nome.jpg)
   real:1 = filmado ou fotografado no próprio lugar; sem isso é ilustrativo (o aviso geral fica no fim da página do plano) */
const P={
 'Centro de Gramado a pé':{im:['v/igreja','f/igreja-dia','f/avenida'],real:1,t:'Caminhar no centro de Gramado',x:'Igreja São Pedro, Rua Coberta e Rua Torta, tudo a pé'},
 'Lago Negro':{im:['v/lago-negro','f/lago-pedalinhos'],casal:['f/lago-casal'],real:1,t:'Visitar o Lago Negro',x:'Volta a pé pela margem; pedalinho é pago à parte'},
 'Catedral de Pedra, em Canela':{im:['f/catedral-sol','f/catedral-flores'],real:1,t:'Ver a Catedral de Pedra',x:'No centro de Canela'},
 'Parque do Caracol':{im:['f/caracol','f/caracol2'],real:1,t:'Ver a Cascata do Caracol',x:'131 metros de queda, em Canela'},
 'Bondinhos Aéreos – Parques da Serra':{im:['f/bondinho','f/caracol2'],real:1,t:'Descer o vale nos Bondinhos',x:'De frente pra cascata, em Canela'},
 'Skyglass Canela':{im:['f/vidro','f/caracol-drone'],real:1,t:'Pisar sobre o vale no Skyglass',x:'Plataforma de vidro, em Canela'},
 'Snowland':{im:['f/snowland-ursos'],real:1,t:'Brincar na neve do Snowland',x:'Parque coberto, com neve o ano todo'},
 'Mini Mundo':{im:['f/mini-mundo-praca'],real:1,t:'Virar gigante no Mini Mundo',x:'Cidades inteiras em miniatura'},
 'Terra Mágica Florybal':{im:['f/florybal'],real:1,t:'Explorar a Terra Mágica Florybal',x:'Parque temático na mata, em Canela'},
 'Dreamland Museu de Cera':{im:['f/dreamland'],real:1,t:'Tirar foto com os famosos no Dreamland',x:'Museu de cera, coberto'},
 'Fábricas de chocolate e lojas de malha':{im:['f/bombons'],natal:['v/fondue-chocolate'],compras:['f/malhas','f/bombons'],t:'Provar chocolate artesanal',x:'Fábricas com degustação e lojas de malha'},
 'Café colonial':{im:['f/cafe-colonial'],real:1,t:'Sentar pra um café colonial',x:'Bela Vista, Av. das Hortênsias, 3500. Vale por um almoço'},
 'Natal Luz':{im:['f/natal-luz'],real:1,t:'Entrar no clima do Natal Luz',x:'Decoração e espetáculos da temporada'},
 'Bento Gonçalves: Vale dos Vinhedos e Maria Fumaça':{im:['f/vinhedo'],real:1,t:'Passar o dia no Vale dos Vinhedos',x:'Vinícolas e Maria Fumaça, em Bento Gonçalves'},
 'Alpen Park, em Canela':{im:['v/aventura'],t:'Sentir o frio na barriga no Alpen Park',x:'Tirolesa e montanha-russa alpina, em Canela'},
 'Tarde de spa':{im:['f/ofuro'],casal:['v/spa'],t:'Desacelerar numa tarde de spa',x:'Vários hotéis vendem day spa'},
 'Hortênsias de Gramado e Canela':{im:['v/hortensias','f/hortensia'],t:'Passear entre as hortênsias',x:'Estradas e jardins floridos'},
 'Vinícola Jolimont, em Canela':{im:['v/vinho'],t:'Provar vinhos na Jolimont',x:'Visita com degustação, em Canela'},
 'Acquamotion':{im:['v/luterana'],t:'Nadar em água quente no Acquamotion',x:'Parque aquático coberto'},
 'GramadoZoo':{im:['v/luterana'],t:'Ver os animais do GramadoZoo',x:'Zoológico na entrada de Gramado'},
 'Le Jardin Parque de Lavanda':{im:['v/luterana'],t:'Passear entre as lavandas do Le Jardin',x:'Jardins em Gramado'},
 'Olivas de Gramado':{im:['f/igreja-dourada'],t:'Ver o pôr do sol no Olivas de Gramado',x:'Oliveiras, azeite e vista'},
 'Super Carros':{im:['f/avenida'],t:'Ver os esportivos do Super Carros',x:'Exposição coberta, em Gramado'},
 'Hollywood Dream Cars':{im:['f/avenida'],t:'Ver carros antigos no Hollywood Dream Cars',x:'Museu do automóvel, em Gramado'},
 'Mundo a Vapor, em Canela':{im:['f/catedral-flores'],t:'Explorar o Mundo a Vapor',x:'Máquinas a vapor e salas imersivas, em Canela'},
 'Museu do Festival de Cinema':{im:['f/avenida'],t:'Entrar na história do cinema',x:'Ao lado do Palácio dos Festivais'},
 'Tour pelas colônias de Gramado':{im:['f/igreja-neblina'],t:'Conhecer as colônias do interior',x:'Passeio guiado por propriedades de famílias de imigrantes'},
 'Jantar com música ao vivo':{im:['f/noite-centro'],t:'Jantar com música ao vivo'},
 'Fondue':{im:['v/fondue'],t:'Jantar fondue'},
 'Jantar e chocolate quente na Rua Coberta':{im:['v/chocolate'],natal:['f/rua-coberta-natal'],t:'Tomar chocolate quente na Rua Coberta'},
 'Galeto ou massas em Canela':{im:['v/galeto','v/prato'],t:'Jantar galeto em Canela'},
 'Jantar à luz de velas':{im:['v/velas'],t:'Jantar à luz de velas'},
 'Cervejaria artesanal':{im:['v/cerveja'],t:'Brindar com chope da Serra'},
 'Noite de vinhos no centro':{im:['v/vinho'],t:'Fechar a noite com vinho'},
 'Espetáculo noturno do Natal Luz':{im:['f/natal-largo'],real:1,t:'Assistir ao espetáculo do Natal Luz',x:'Ingressos esgotam: compre antes'}};
/* pratos do almoço. Os de VEG não têm carne e são os únicos usados pra quem é vegetariano */
const PRATO={massa:['v/prato','f/almoco-massa'],risoto:['f/almoco-risoto','v/prato2'],buffet:['f/almoco-buffet'],brasa:['v/galeto','f/almoco-buffet'],grelhado:['f/almoco-grelhado']},VEG=['f/almoco-massa','f/almoco-risoto','f/almoco-grelhado'];
/* escolhe imagem e frase da parada. `us` guarda o que já apareceu, pra não repetir foto na mesma sequência */
function info(p,a={},us){let im,o;const veg=(a.food||[]).includes('veg');
 if(p.almoco){im=PRATO[p.prato]||PRATO.massa;if(veg)im=[...im.filter(x=>VEG.includes(x)),...VEG];o={t:p.t,x:p.d}}
 else if(p.special){im=['v/velas'];o={t:p.n,x:p.tags.includes('fondue')?'Com fondue. Reserve com antecedência':'Reserve com antecedência'};if(p.tags.includes('fondue'))im=['v/fondue','v/velas']}
 else{const i=P[p.n];if(!i){im=['v/luterana','f/igreja-neblina'];o={real:1,t:'Tempo livre em Gramado',x:'Sem pressa, do seu jeito'}}
  else{const k=a.interests||[];im=[...(a.profile==='casal'&&i.casal||[]),...(NATAL.includes(a.month)&&i.natal||[]),...(k.includes('compras')&&!k.includes('chocolate')&&i.compras||[]),...i.im];
   o={t:i.t,x:i.x,real:i.real||(i.natal&&/rua-coberta/.test(im[0])?1:0)};if(/malhas/.test(im[0]))o.t='Comprar malhas e provar chocolate'}}
 const f=us&&im.find(x=>!us.has(x))||im[0];if(us)us.add(f);
 return{...o,...(f[0]==='v'?{v:f.slice(2)}:{f:f.slice(2)})}}
/* caminho da imagem parada (foto ou primeiro quadro do vídeo) */
const foto=i=>i.v?'v/'+i.v:'f/'+i.f;
const FOCO={fondue:'fondue',jantar:'jantar romântico',cafe:'café colonial',chocolate:'chocolates',natal:'Natal Luz',neve:'parques de neve',tematico:'parques temáticos',mirantes:'cascatas e mirantes',aventura:'aventura',vinho:'vinícolas',cerveja:'cervejarias',compras:'malhas e outlets',centro:'o centro a pé',spa:'spa e descanso',hortensias:'hortênsias e jardins',chocoquente:'chocolate quente',italiano:'massas e galeto',churrasco:'churrasco',noite:'bares e música ao vivo',pedalinho:'pedalinho no Lago Negro',bondinho:'bondinho',natureza:'natureza',instagram:'lugares pra fotos',lavanda:'lavandas',oliva:'oliveiras e pôr do sol',animais:'animais',aquatico:'parque aquático',vidro:'plataforma de vidro',radical:'montanha-russa e tirolesa',carros:'carros antigos e esportivos',igrejas:'igrejas e arquitetura',museus:'museus e exposições',cinema:'cinema',trem:'Maria Fumaça',rural:'vida no interior',gratis:'passeios de graça'};
const PALAVRA={fondue:'Fondue',jantar:'Jantar a dois',cafe:'Café colonial',chocolate:'Chocolate',natal:'Natal Luz',neve:'Neve',tematico:'Parques',mirantes:'Cascatas',aventura:'Aventura',vinho:'Vinho',cerveja:'Chope',compras:'Malhas',centro:'Passeio a pé',spa:'Descanso',hortensias:'Hortênsias',kidsfood:'Crianças',chocoquente:'Chocolate quente',italiano:'Massas',churrasco:'Churrasco',noite:'Música',pedalinho:'Lago Negro',bondinho:'Bondinho',natureza:'Natureza',instagram:'Fotos',lavanda:'Lavandas',oliva:'Pôr do sol',animais:'Animais',aquatico:'Água quente',vidro:'Nas alturas',radical:'Montanha-russa',carros:'Carros',igrejas:'Igrejas',museus:'Museus',cinema:'Cinema',trem:'Maria Fumaça',rural:'Interior',gratis:'De graça'};

const PERFIL={
 casal:{capa:{v:'igreja'},fala:'Vamos em casal',voz:'vocês',res:'Seu roteiro a dois',post:'Gramado a dois',palavra:'A dois',bg:'#17332b'},
 familia:{capa:{v:'luterana'},fala:'Vamos em família',voz:'vocês',res:'Seu roteiro em família',post:'Gramado em família',palavra:'Em família',bg:'#7d1f33'},
 amigos:{capa:{v:'rua-torta'},fala:'Vou com amigos',voz:'vocês',res:'O roteiro da turma',post:'Gramado com a turma',palavra:'Com a turma',bg:'#1c3f5c'},
 melhor:{capa:{v:'lago-negro'},fala:'Vamos na melhor idade',voz:'vocês',res:'Seu roteiro',post:'Gramado sem pressa',palavra:'Com conforto',bg:'#2b4a37'},
 solo:{capa:{f:'catedral-flores'},fala:'Vou só eu',voz:'você',res:'Seu roteiro solo',post:'Gramado do meu jeito',palavra:'Do seu jeito',bg:'#26345a'}};
const perfil=a=>PERFIL[a.profile]||PERFIL.casal;

/* por que a parada está no roteiro. Só devolve motivo que os dados confirmam. */
function motivos(p,a,booked){const o=[];
 if(p.special)return ['Porque é a data especial da viagem'];
 if(p.almoco){for(const i of a.interests||[])if(i!=='centro'&&casa(p,i))o.push('Porque você marcou '+FOCO[i]);if(a.profile==='familia'&&p.kids)o.push('Porque é fácil de ir com crianças');
  if(p.preco&&p.lvl<=nivel(a))o.push('Porque cabe no gasto que você escolheu');o.push('Porque fica na cidade dos passeios do dia');return o}
 if(booked&&booked.has(p.n))o.push('Porque você já comprou');
 for(const i of a.interests||[])if(casa(p,i)&&(i!=='centro'||/Centro|Rua Coberta/.test(p.n))&&!(i==='mirantes'&&p.n==='Lago Negro'))o.push('Porque você marcou '+(i==='vinho'&&p.lvl?'vinho':FOCO[i]));
 if(p.months&&a.month&&p.months.includes(a.month)&&p.tags.includes('hortensias'))o.push('Porque '+mes(a.month)+' é época de hortênsia');
 if(p.lvl&&a.profile==='familia'&&p.tags.includes('criancas'))o.push('Porque é fácil de ir com crianças');
 const ot=objTags(a.objective);
 if(a.objective&&p.tags.some(t=>ot.includes(t)&&!(p.lvl&&t==='criancas')))o.push(/pedido/i.test(a.objective)?'Porque você planeja um pedido especial':'Porque você quer '+baixa(a.objective.split(':')[0]));
 if(p.months&&a.month&&p.months.includes(a.month))if(!p.tags.includes('hortensias'))o.push('Porque só acontece nessa época do ano');
 if(p.cost===0&&a.fear==='furada')o.push('Porque é grátis e segura o orçamento');
 if(p.indoor&&a.fear==='clima')o.push('Porque é coberto e funciona até com chuva');
 if(a.profile==='familia'&&p.kids)o.push('Porque funciona bem com crianças');
 if(p.tags.includes('classico')&&a.visits===1)o.push('Porque é um clássico da primeira viagem');
 if(p.lvl&&p.lvl<=nivel(a))o.push('Porque cabe no gasto que você escolheu');
 if(livre(p))return [a.pace===1?'Porque você escolheu um ritmo tranquilo':'Pra repetir o que mais gostou ou só descansar'];
 if(!o.length)o.push('Porque foi o que melhor encaixou nas suas respostas');
 return o}

const livre=p=>!p.special&&!p.lvl&&!P[p.n];
const ORDEM=['manha','almoco','tarde','noite'],NOME={manha:'De manhã',almoco:'No almoço',tarde:'À tarde',noite:'À noite'};
const paradas=d=>ORDEM.filter(k=>d.items[k]&&d.items[k].n!=='Continuação do passeio').map(k=>({k,p:d.items[k]}));
/* o dia que mais combina com as respostas; chegada e volta só entram quando não há outro */
function melhorDia(r,a){const n=r.days.length;let c=r.days;if(n>2){c=c.slice(1,-1);if(r.alvo&&!c.includes(r.alvo))c=[r.alvo,...c]}
 const v=d=>paradas(d).reduce((t,{p})=>t+(livre(p)||p.almoco?0:1+((a.interests||[]).some(i=>casa(p,i))?2:0)+(p.tags.some(x=>objTags(a.objective).includes(x))?2:0)+(info(p,a).real?1:0)+(p.special?2:0)),0);
 const cheio=d=>paradas(d).filter(x=>!livre(x.p)).length>=3;if(c.some(cheio))c=c.filter(cheio);return c.slice().sort((x,y)=>v(y)-v(x)||x.i-y.i)[0]}
/* quanto do dia fica aberto: viagem curta mostra menos, pra não entregar o roteiro todo */
const abertas=(r,a)=>{const n=r.days.length,d=melhorDia(r,a),tt=paradas(d),cc=tt.filter(x=>!livre(x.p)),t=cc.length>1?cc:tt,q=n===1?Math.max(1,Math.min(2,t.length-1)):n===2?2:4;return{d,ver:t.slice(0,q),resto:t.slice(q)}};
function comMotivo(lista,a,booked){const ja=new Set();let ant;return lista.map(x=>{const m=motivos(x.p,a,booked);let e=m.find(t=>!ja.has(t));if(!e)e=x.p.area&&x.p.area===ant?'Porque fica na mesma cidade da parada anterior':m[0];ja.add(e);if(x.p.area)ant=x.p.area;return{...x,why:e}})}
function hora(d,k,p,a){if(k==='almoco')return d.items.manha&&d.items.manha.depois||'12h30';if(p.refeicao)return d.i===0?'15h':'13h';if(p.n==='Natal Luz')return'18h';if(d.full&&k==='manha')return'7h30';if(k==='manha')return p.abre||'9h';if(k==='tarde')return p.pm?p.tarde||'16h30':(d.i===0&&(a.arr==='almoco'||a.arr==='tarde')||d.items.manha&&d.items.manha.depois?'15h':'14h30');return'19h30'}
/* etiqueta de preço e linha de lugar */
const preco=(p,bk)=>bk?'já comprado':p.almoco?p.preco:p.cost===0&&P[p.n]?'grátis':cheio(p)?(comCupom(p)?brl(comCupom(p))+' com desconto':brl(cheio(p))+' por pessoa'):'';
const lugar=(p,a)=>p.onde?(typeof p.onde==='function'?p.onde(a):p.onde):info(p,a).x||'';

/* o que responde à preocupação */
function diagnostico(r,a){const todas=r.days.flatMap(d=>['manha','tarde'].map(k=>d.items[k]).filter(p=>p&&P[p.n])),gratis=todas.filter(p=>p.cost===0),
  mix=r.days.filter(d=>!d.full&&d.items.manha&&d.items.tarde&&d.items.manha.area&&d.items.tarde.area&&d.items.manha.area!==d.items.tarde.area).length,v=perfil(a).voz,n=r.days.length;
 const D={
 furada:{risco:'O risco da sua viagem: pagar caro pelo que não combina com '+v,t:gratis.length>1?gratis.length+' paradas lindas sem pagar ingresso.':'O preço de tudo, antes de sair de casa.',x:'Você não quer gastar com furada. O roteiro mostra o que é grátis, quanto custa o resto e onde tem desconto.'},
 clima:{risco:'O risco da sua viagem: perder um dia por causa da chuva',t:r.planB.length+' opções cobertas se o tempo virar.',x:'Você se preocupa com a chuva. Dá pra trocar o passeio na hora, sem perder o dia.'},
 frustrar:{risco:'O risco da sua viagem: um roteiro que agrada só uma pessoa',t:a.pace===1?'1 passeio por dia, sem correria.':a.pace===3?'O máximo que cabe, dia por dia.':'2 passeios por dia, com tempo pra curtir.',x:'Você quer que todo mundo goste. Dá pra trocar qualquer passeio que não combine com o grupo.'},
 logistica:{risco:'O risco da sua viagem: passar o dia indo e voltando',t:mix?(n-mix)+' de '+n+' dias numa cidade só.':n>1?'Cada dia numa cidade só.':'Seu dia numa cidade só.',x:'Você não quer perder tempo com deslocamento. Juntamos as paradas por cidade.'}};
 return{...(D[a.fear]||D.furada),gratis:gratis.length}}

/* fotos dos outros dias, sem dizer o que é */
function vitrine(r,a){const d0=melhorDia(r,a),us=new Set(paradas(d0).map(x=>foto(info(x.p,a)))),alt=['f/igreja-dourada','f/caracol2','f/catedral-flores','f/noite-centro','f/lago-pedalinhos','f/rua-torta','v/luterana'];
 return r.days.filter(d=>d!==d0).map(d=>{const t=paradas(d).filter(x=>!livre(x.p)&&!x.p.almoco);let g=(t.map(x=>info(x.p,a)).sort((x,y)=>(y.real||0)-(x.real||0)).map(foto).find(f=>!us.has(f)))||alt.find(z=>!us.has(z))||'f/igreja-dourada';us.add(g);return{l:'Dia '+(d.i+1),f:g}})}

/* o que os cupons tiram da conta do grupo inteiro, com os preços medidos (PRECO). Soma o que já está no roteiro; se for pouco, soma as três atrações
   sugeridas na tela. Abaixo do preço do guia, a promessa não aparece (ok: false) */
function economia(r){const g=r.ppl,soma=l=>Math.floor(l.reduce((t,p)=>t+poupado(p),0)*g/5)*5,maior=l=>l.slice().sort((x,y)=>poupado(y)-poupado(x)),
  ps=maior([...new Set(r.days.flatMap(d=>['manha','tarde'].map(k=>d.items[k])))].filter(p=>p&&poupado(p)>0&&!r.booked.has(p.n))),no=soma(ps)>=40,
  itens=no?ps.slice(0,3):maior(r.comCupom.filter(p=>!r.booked.has(p.n)).slice(0,3)),valor=soma(no?ps:itens),q=itens.length,quem=g>1?' pra '+g+' pessoas':'';
 return{no,itens,mais:no?ps.length-q:0,valor,ok:valor>=40,quem,onde:no?'nos passeios do seu roteiro':'usando '+q+' cupons',titulo:'Economize cerca de R$ '+valor+quem,
  texto:(no?'É o desconto dos passeios que já estão no seu roteiro.':'É o desconto somado destas '+q+' atrações, com os cupons do guia.')+' Só isso já paga o guia.'}}

/* preço dividido pelos dias da viagem, ao lado do que os cupons economizam */
const porDia=(v,n)=>Math.floor(v/n)+1;
const cada=(v,n,E)=>{const e=E.ok?'pra economizar cerca de R$ '+E.valor+' '+E.onde:'';return n>1?'Menos de R$ '+porDia(v,n)+' por dia '+(e||'de viagem'):e?'P'+e.slice(1):'O dia inteiro resolvido'};
const periodo=a=>{if(!a.date)return a.month?MONTHS[a.month-1]:'';const i=new Date(a.date.y,a.date.m-1,a.date.d),f=new Date(a.date.y,a.date.m-1,a.date.d+(a.days||1)-1);
 return a.days===1?i.getDate()+' de '+mes(a.date.m):i.getMonth()===f.getMonth()?i.getDate()+' a '+f.getDate()+' de '+mes(a.date.m):i.getDate()+' de '+mes(a.date.m)+' a '+f.getDate()+' de '+mes(f.getMonth()+1)};
const dias=n=>n+(n>1?' dias':' dia');
/* tudo que vai no guia; a mesma lista alimenta o último story e a página do plano */
function pacote(r,a,bonus){const n=r.days.length,E=economia(r);return [
 ['Mais de 30 cupons de desconto',E.ok?'Cerca de R$ '+E.valor+' a menos '+E.onde+'.':'Em parques, museus e restaurantes.'],
 [n>1?'Os '+n+' dias, hora a hora':'O dia, hora a hora','Horário, endereço e ordem de cada parada.'],
 ['Onde almoçar e jantar','Restaurantes escolhidos pelo seu gasto e perto dos passeios.'],
 ['Quanto custa cada dia','Você soma tudo antes de sair de casa.'],
 [r.planB.length+' passeios pra dia de chuva','O tempo virou? Troque e siga o dia.'],
 ['Trocas à vontade','Mude a data ou o passeio e o roteiro se refaz.'],
 ['Bônus '+bonus,'Dicas só pra quem viaja como '+perfil(a).voz+'.']]}

const CORACAO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.5A5 5 0 0 1 22 8c0 4-3 7.5-10 13z"/></svg>';
const PINO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z"/></svg>';
let mid=n=>(location.pathname.startsWith('/quiz')?'/quiz/midia/':'midia/')+n; // igual a MID, pra página do plano aberta direto, sem passar pelos stories
const fundo=(i,est='')=>`<div class="bg"${i.v?` data-v="${i.v}"`:''} style="background-image:url('${mid(foto(i))}.jpg')${est?';'+est:''}"></div>`;

/* depoimentos reais: primeiro quem viajou do mesmo jeito que o lead, depois quem disse quanto economizou */
const provas=(l,a)=>(l||[]).filter(d=>d.texto||d.print).map((d,i)=>({d,i,v:(d.perfil===a.profile?2:0)+(d.economia?1:0)})).sort((x,y)=>y.v-x.v||x.i-y.i).map(x=>x.d);
const quemFala=l=>l.some(d=>d.parceiro)?'Quem viajou com as dicas de um guia parceiro':'Quem já foi com o guia';
const fala=d=>`<blockquote class="dep${d.print?' pr':''}">${d.print?`<img src="${mid('f/'+d.print)}.webp" width="${d.w||464}" height="${d.h||400}" alt="${esc(d.texto||'Mensagem de cliente')}">`:`<p>${esc(d.texto)}</p>`}<footer>${d.nome?`<b>${esc(d.nome)}</b>`:''}<span>${d.parceiro?'Cliente de um guia parceiro':'Cliente do guia'}</span>${d.viagem?`<span>${esc(d.viagem)}</span>`:''}</footer></blockquote>`;
function telas({a,r,preco:valor,midia,bonus,depoimentos}){mid=midia;
 const pf=perfil(a),n=r.days.length,nome=a.name?chama(a.name):'',o=[],per=periodo(a);
 const vistas=new Set([pf.capa.v?'v/'+pf.capa.v:'f/'+pf.capa.f]);
 // 1. contagem
 let big=n,resto=(n>1?'dias em Gramado':'dia em Gramado')+(nome?', '+nome:'');
 if(a.date){const h=new Date(),f=Math.round((new Date(a.date.y,a.date.m-1,a.date.d)-new Date(h.getFullYear(),h.getMonth(),h.getDate()))/864e5);
  if(f>0){big=f;resto=(f>1?'dias':'dia')+' pra '+(pf.voz==='você'?'sua viagem':'viagem de vocês')+(nome?', '+nome:'')}}
 o.push({d:5500,h:`${fundo(pf.capa)}<div class="sh"></div><div class="t"><h1><span class="big">${big}</span>${resto}</h1><p style="--i:1">Gramado e Canela${per?', '+per.toLowerCase():''}</p></div>`});
 // 2. espelho e resposta à preocupação
 const med={furada:'Sem gastar com furada',clima:'E se chover?',frustrar:'Todo mundo tem que gostar',logistica:'Sem perder tempo na estrada'}[a.fear],D=diagnostico(r,a);
 const f=[pf.fala,a.visits===1?'É a primeira vez':a.visits?(pf.voz==='você'?'Já conheço Gramado':'Já conhecemos Gramado'):'',a.objective?'Quero '+(/pedido/i.test(a.objective)?'fazer um pedido especial':baixa(a.objective.split(':')[0])):'',med].filter(Boolean);
 o.push({d:7500,h:`${fundo(pf.capa.v==='rua-torta'?{f:'igreja-dia'}:{v:'rua-torta'},'--dx:1%')}<div class="sh esc"></div><div class="t"><div class="say">${f.map((x,i)=>`<span style="--n:${i}">${esc(x)}</span>`).join('')}</div><h2 style="--i:12">${esc(D.t)}</h2></div>`});
 vistas.add(pf.capa.v==='rua-torta'?'f/igreja-dia':'v/rua-torta');
 // o dia, parada por parada
 const A=abertas(r,a),pos={manha:0,almoco:1,tarde:2,noite:3};
 comMotivo(A.ver,a,r.booked).forEach(({k,p,why})=>{const i=info(p,a,vistas),pr=preco(p,r.booked.has(p.n)),lg=lugar(p,a);
  o.push({d:6500,sol:pos[k],h:`${fundo(i,'--dx:'+(pos[k]-1.5)+'%')}<div class="sh p${pos[k]}"></div><div class="t"><div class="qd"><span class="di">Prévia do seu ${n>1?(A.d.i+1)+'º dia':'dia'}</span><span class="hr">${hora(A.d,k,p,a)}</span></div><h2 style="--i:1">${esc(i.t)}</h2>${lg?`<p class="lg" style="--i:2">${PINO}<span>${esc(lg)}</span></p>`:''}${pr?`<p class="pr" style="--i:2"><b>${esc(pr)}</b></p>`:''}<p class="why" style="--i:3">${CORACAO}<span>${esc(why)}</span></p></div>`})});
 // o que falta
 const falta=[...A.resto.map(({k,p})=>({l:{almoco:'Almoço',tarde:'Tarde',noite:'Noite'}[k]||NOME[k],p})),...r.days.filter(d=>d!==A.d).map(d=>{const t=paradas(d);const m=t.find(x=>!livre(x.p)&&!x.p.almoco&&info(x.p,a).real)||t.find(x=>!livre(x.p)&&!x.p.almoco)||t[0];return{l:'Dia '+(d.i+1),p:m&&m.p}})];
 const usadas=vistas,alt=['f/igreja-dourada','f/caracol2','f/catedral-flores','f/noite-centro','f/lago-pedalinhos','f/rua-torta','v/luterana','f/igreja-neblina'],lq=[];
 for(const x of falta){let g=x.p?foto(info(x.p,a,new Set(usadas))):'';if(!g||usadas.has(g))g=alt.find(z=>!usadas.has(z))||'f/igreja-dourada';usadas.add(g);lq.push({l:x.l,f:g})}
 const mostra=lq.length>3?[lq[0],lq[Math.floor(lq.length/2)],lq[lq.length-1]]:lq,k=n-1;
 if(mostra.length)o.push({d:6500,cor:pf.bg,h:`<div class="fan f${mostra.length}">${mostra.map((x,i)=>`<div style="--n:${i};background-image:url('${mid(x.f)}.jpg')"><b>${x.l}</b></div>`).join('')}</div><div class="t"><h2 style="--i:5">${n===1?'E o seu dia ainda não acabou':'Este foi só um dos seus '+n+' dias'}</h2><p style="--i:6">${n===1?'O resto já está montado':k===1?'O outro já está montado':'Os outros '+k+' já estão montados'}, com horário, onde comer e quanto custa.</p></div>`});
 // economia
 const E=economia(r);
 if(E.ok)o.push({d:8000,cor:pf.bg,h:`<div class="tks">${E.itens.map((p,i)=>`<div class="tk" style="--n:${i}"><i style="background-image:url('${mid(foto(info(p,a)))}.jpg')"></i><span><b>${esc(p.n)}</b><s>${brl(cheio(p))}</s> <em>${brl(comCupom(p))}</em></span></div>`).join('')}</div><div class="t"><h2 style="--i:6">Economize cerca de <span class="ouro">R$ ${E.valor}</span>${E.quem}</h2><p style="--i:7">${E.texto}</p><small style="--i:7">Preços de adulto, por pessoa, vistos em dezembro de 2026. Podem mudar.</small></div>`});
 // prova social: logo depois da promessa de economia e antes do preço
 const dps=provas(depoimentos,a).slice(0,4),PD=5000;
 if(dps.length)o.push({d:PD*dps.length,h:`${fundo({f:'noite-centro'})}<div class="sh esc"></div><div class="t"><h2>${quemFala(dps)}</h2><div class="car" style="--t:${PD}ms">${dps.map((d,i)=>`<div class="${i===dps.length-1?'fica':''}" style="--n:${i}">${fala(d)}</div>`).join('')}</div></div>`});
 // o app: vídeo inteiro num cartão, sem cortar, porque as legendas ficam no alto do quadro
 o.push({d:27000,cor:pf.bg,h:`<div class="apx"><h2>${nome?nome+', é':'É'} isto que chega no seu celular</h2><div class="apv">${fundo({v:'app-2'})}</div></div>`});
 // oferta
 const pk=pacote(r,a,bonus);
 o.push({d:0,fim:1,h:`${fundo({v:'igreja'})}<div class="sh fimsh"></div><div class="ofx"><h2>${nome?nome+', l':'L'}eve ${n>1?'os '+n+' dias prontos':'o dia pronto'}</h2><ul>${pk.map((x,i)=>`<li style="--n:${i}">${esc(x[0])}${i?'':`<em>${esc(x[1])}</em>`}</li>`).join('')}</ul><div class="val"><b>R$ ${valor.toFixed(2).replace('.',',')}</b><span>${cada(valor,n,E)}</span></div><button class="go2" data-st="buy">Quero meu roteiro completo</button><p class="gar">Pagamento único. Garantia de 7 dias</p><button class="lk" data-st="plan"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>Role pra baixo e veja os detalhes</button></div>`});
 return o}

/* vídeos: baixa inteiro e toca da memória, pra não depender do servidor aceitar trechos (exigência do iPhone) */
const cache={};
const video=n=>cache[n]||(cache[n]=fetch(mid('v/'+n)+'.mp4').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete cache[n];return null}));
function toca(box){const b=box&&box.querySelector('.bg[data-v]');if(!b)return;let v=b.querySelector('video');
 if(v){v.currentTime=0;v.play().catch(()=>{});return}
 v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;
 if(['chegada','app-2'].includes(b.dataset.v))v.loop=false;v.onplaying=()=>v.classList.add('ok');b.append(v);
 video(b.dataset.v).then(u=>{if(u&&b.isConnected){v.src=u;v.play().catch(()=>{})}})}
const para=box=>{const v=box&&box.querySelector('.bg video');if(v)v.pause()};
const calmo=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const nomesV=h=>[...h.matchAll(/data-v="([^"]+)"/g)].map(m=>m[1]),nomesF=h=>[...h.matchAll(/url\('([^']+)'\)/g)].map(m=>m[1]);
function adianta(ts){for(const t of ts)if(t){nomesF(t.h).forEach(u=>{new Image().src=u});if(!calmo())nomesV(t.h).forEach(video)}}

const sala=(cls,bg)=>{const el=document.createElement('div');el.className='st-room '+cls;el.style.background=bg;document.body.append(el);document.documentElement.classList.add('st-on');return el};
const solta=el=>{el.remove();if(!document.querySelector('.st-room'))document.documentElement.classList.remove('st-on')};

/* abertura: uma palavra por vez sobre o vídeo; o botão só aparece no fim */
function palavras(a){const w=[perfil(a).palavra];if(a.month)w.push(MONTHS[a.month-1]);w.push(dias(a.days||3));
 for(const i of (a.interests||[]).slice(0,3))if(PALAVRA[i])w.push(PALAVRA[i]);
 w.push({furada:'Sem furada',clima:'Com ou sem chuva',frustrar:'Todos felizes',logistica:'Sem vai e volta'}[a.fear]||'Do seu jeito');return w}
function carrega(op){mid=op.midia;const {a}=op,W=palavras(a),passo=calmo()?500:1450,el=sala('st-load',perfil(a).bg),nome=a.name?chama(a.name)+', s':'S';
 el.innerHTML=`<main class="stage" aria-label="Montando seu roteiro"><section class="s on">${fundo({v:'chegada'})}<div class="sh lsh"></div></section><button class="volta" data-st="volta" aria-label="Voltar">‹ Voltar</button><div class="pal" role="status"></div><div class="fio"><i style="animation-duration:${W.length*passo+600}ms"></i></div><div class="prt" hidden><h1>${nome}eu roteiro está pronto</h1><button class="go2" data-st="abre">Ver meu roteiro</button></div></main>`;
 const q=x=>el.querySelector(x),T=telas(op);let i=0,t,vivo=true;toca(el);adianta(T.slice(0,3));
 const vai=()=>{if(!vivo)return;if(i<W.length){q('.pal').innerHTML=`<span style="animation-duration:${passo}ms">${esc(W[i++])}</span>`;t=setTimeout(vai,passo)}
  else{q('.pal').innerHTML='';q('.fio').hidden=true;q('.prt').hidden=false;adianta(T.slice(3,5));op.track&&op.track('roteiro_pronto')}};
 t=setTimeout(vai,600);
 el.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b||!vivo)return;
  if(b.dataset.st==='volta'){vivo=false;clearTimeout(t);solta(el);op.volta()}
  if(b.dataset.st==='abre'){vivo=false;op.segue();
   if(op.simples){solta(el);return}
   abre({...op,de:b.getBoundingClientRect(),pronto:()=>solta(el)})}});
 return()=>{vivo=false;clearTimeout(t);solta(el)}}

function abre(op){mid=op.midia;
 const T=telas(op),N=T.length,calm=calmo(),seta=d=>`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
 const el=sala('st-hist',perfil(op.a).bg);
 el.innerHTML=`<button class="side" data-st="prev" aria-label="Tela anterior">${seta('M15 5l-7 7 7 7')}</button>
 <main class="stage" aria-label="Stories do seu roteiro"><div class="st-top"><div class="bars" aria-hidden="true">${T.map(()=>'<i></i>').join('')}</div><div class="st-row"><b>${op.a.name?'Viagem de '+chama(op.a.name):'Sua viagem'}</b><button class="ic2" data-st="pause" aria-label="Pausar">${seta('M9 6v12M15 6v12')}</button><button class="skip" data-st="plan">Ver meu plano</button></div></div>
 <button class="tap tp" aria-label="Voltar uma tela"></button><button class="tap tn" aria-label="Avançar uma tela"></button>
 ${T.map(t=>`<section class="s"${t.cor?` style="background:${t.cor}"`:''}>${t.h}</section>`).join('')}
 <div class="arc" data-p="0" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-4 105 Q50 -62 104 105" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="2 6" vector-effect="non-scaling-stroke"/></svg><div class="sun"></div></div></main>
 <button class="side" data-st="next" aria-label="Próxima tela">${seta('M9 5l7 7-7 7')}</button>`;
 const q=x=>el.querySelector(x),S=[...el.querySelectorAll('.s')],B=[...el.querySelectorAll('.bars i')],stage=q('.stage'),pause=q('[data-st=pause]');
 let i=0,timer=0,left=0,since=0,paused=false,held=false,downAt=0,vivo=true;
 const dur=()=>calm?0:T[i].d,vid=()=>S[i].querySelector('.bg video');
 const run=ms=>{clearTimeout(timer);left=ms;since=Date.now();if(ms)timer=setTimeout(()=>show(i+1),ms)};
 const hold=on=>{if(!dur())return;stage.classList.toggle('paused',on);const v=vid();if(on){clearTimeout(timer);left-=Date.now()-since;v&&v.pause()}else{run(Math.max(left,300));v&&v.src&&v.play().catch(()=>{})}};
 const icone=v=>{pause.setAttribute('aria-label',v?'Continuar':'Pausar');pause.querySelector('path').setAttribute('d',v?'M8 5l11 7-11 7z':'M9 6v12M15 6v12')};
 function show(k){if(!vivo||(k>N-1&&i===N-1))return;const antes=S[i];i=Math.max(0,Math.min(N-1,k));paused=false;icone(false);stage.classList.remove('paused');
  if(antes!==S[i])setTimeout(()=>{if(!antes.classList.contains('on'))para(antes)},600);
  S.forEach((s,x)=>{s.classList.toggle('on',x===i);s.inert=x!==i});if(!calm)toca(S[i]);adianta([T[i+1],T[i+2]]);
  B.forEach((b,x)=>{b.className='';void b.offsetWidth;b.className=x<i?'done':x===i?'now'+(dur()?'':' still'):'';b.style.setProperty('--d',T[i].d+'ms')});
  const arc=q('.arc'),sol=T[i].sol!==undefined;arc.classList.toggle('on',sol);if(sol)arc.dataset.p=T[i].sol;
  pause.hidden=!dur();q('.skip').hidden=i===N-1;stage.classList.toggle('fim',i===N-1);
  q('.side[data-st=prev]').disabled=i===0;q('.side[data-st=next]').disabled=i===N-1;
  op.track&&op.track('story_'+(i+1)+(i===N-1?'_oferta':''));run(dur());i===N-1?espia.liga():espia.desliga()}
 /* última tela: a página inteira sobe um pouco, mostra o plano que está embaixo e volta, em looping.
    Arrastar pra cima (ou rolar) leva até o plano, acompanhando o dedo. */
 const espia=(()=>{let sob=null,dy=0,raf=0,t=0,indo=false,h0=0;const H=()=>innerHeight,suave=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sai=x=>1-Math.pow(1-x,3);
  const pos=v=>{dy=v;el.style.transform=v?`translate3d(0,${-v}px,0)`:'';if(sob)sob.style.transform=`translate3d(0,${H()-v-h0*(1-v/H())}px,0)`};
  const anda=(ate,ms,ease,fim)=>{cancelAnimationFrame(raf);const de=dy,t0=performance.now(),q=n=>{const x=Math.min(1,(n-t0)/ms);pos(de+(ate-de)*ease(x));x<1?raf=requestAnimationFrame(q):fim&&fim()};raf=requestAnimationFrame(q)};
  const para=()=>{clearTimeout(t);cancelAnimationFrame(raf)};
  const agenda=ms=>{clearTimeout(t);if(!calm)t=setTimeout(pulo,ms)};
  function pulo(){if(document.hidden||document.querySelector('.modal:not([hidden])'))return agenda(1500);
   anda(Math.min(120,H()*.15),650,suave,()=>{t=setTimeout(()=>anda(0,600,suave,()=>agenda(2000)),420)})}
  return{liga(){if(sob||!op.debaixo)return;sob=document.createElement('div');sob.className='sob';sob.inert=true;sob.setAttribute('aria-hidden','true');sob.innerHTML=op.debaixo();sob.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));document.body.append(sob);
    const tp=sob.querySelector('.top');h0=tp?tp.offsetTop+tp.offsetHeight:0;pos(0);agenda(1600)},
   desliga(){para();indo=false;if(sob){pos(0);sob.remove();sob=null}},
   segura:para,solta(){if(!indo&&sob)anda(0,380,sai,()=>agenda(2600))},pos,get dy(){return dy},get ativa(){return !!sob&&!indo},
   vai(como){if(indo)return;para();indo=true;op.track&&op.track(como);const fim=()=>{fecha();op.plano()};if(!sob||calm)return fim();anda(H(),Math.max(260,520*(1-dy/H())),sai,fim)}}})();
 const noFim=()=>{const o=S[N-1].querySelector('.ofx');return o.scrollHeight-o.clientHeight-o.scrollTop<=2};
 let g=null;
 el.addEventListener('touchstart',e=>{if(!espia.ativa||e.touches.length>1){g=null;return}const p=e.touches[0];espia.segura();g={x:p.clientX,y:p.clientY,d0:espia.dy,t:Date.now(),puxa:false}},{passive:true});
 el.addEventListener('touchmove',e=>{if(!g)return;const p=e.touches[0],d=g.y-p.clientY;
  if(!g.puxa){if(Math.abs(d)<7||Math.abs(p.clientX-g.x)>Math.abs(d)||!(g.d0>0||(d>0&&noFim())))return;g.puxa=true;g.y=p.clientY;return e.cancelable&&e.preventDefault()}
  if(e.cancelable)e.preventDefault();espia.pos(Math.max(0,Math.min(innerHeight,g.d0+d)))},{passive:false});
 const larga=()=>{if(!g)return;const v=(espia.dy-g.d0)/Math.max(1,Date.now()-g.t),vai=g.puxa&&(espia.dy-g.d0>innerHeight*.16||(v>.35&&espia.dy-g.d0>24));g=null;vai?espia.vai('arrastou_plano'):espia.solta()};
 el.addEventListener('touchend',larga);el.addEventListener('touchcancel',larga);
 el.addEventListener('wheel',e=>{if(espia.ativa&&e.deltaY>8&&noFim())espia.vai('arrastou_plano')},{passive:true});
 function fecha(){espia.desliga();vivo=false;clearTimeout(timer);removeEventListener('keydown',tecla);document.removeEventListener('visibilitychange',vis);solta(el)}
 const tecla=e=>{if(e.target.closest&&e.target.closest('.modal'))return;if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1);if((e.key==='ArrowDown'||e.key==='PageDown')&&espia.ativa)espia.vai('arrastou_plano')},vis=()=>{if(!paused)hold(document.hidden)};
 // segurar pausa; toque curto navega
 for(const [c,d] of [['.tp',-1],['.tn',1]]){const b=q(c),up=()=>{if(held){held=false;hold(false)}};
  b.onpointerdown=()=>{downAt=Date.now();if(!paused){held=true;hold(true)}};b.onpointerup=b.onpointercancel=b.onpointerleave=up;
  b.onclick=e=>{if(e.detail&&Date.now()-downAt>350)return;show(i+d)};b.oncontextmenu=e=>e.preventDefault()}
 el.addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(!b)return;const x=b.dataset.st;
  if(x==='prev')show(i-1);if(x==='next')show(i+1);if(x==='pause'){const v=!paused;hold(v);paused=v;icone(v)}
  if(x==='buy')op.comprar();if(x==='plan'){if(i===N-1)return espia.vai('abriu_plano');op.track&&op.track('pulou_stories');fecha();op.plano()}});
 addEventListener('keydown',tecla);document.addEventListener('visibilitychange',vis);
 // abre devagar, crescendo a partir do botão
 const de=op.de;
 if(de&&!calm&&el.animate){const w=innerWidth,h=innerHeight,r=`inset(${de.top}px ${w-de.right}px ${h-de.bottom}px ${de.left}px round 18px)`;
  const veu=document.createElement('div');veu.className='veu';el.append(veu);
  toca(S[0]);S[0].classList.add('on');
  veu.animate([{opacity:1},{opacity:1,offset:.18},{opacity:0}],{duration:1500,easing:'ease-in-out',fill:'forwards'});
  const an=el.animate([{clipPath:r},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:1700,easing:'cubic-bezier(.62,.02,.18,1)',fill:'backwards'});
  let feito=false;const fim=()=>{if(feito)return;feito=true;veu.remove();op.pronto&&op.pronto();show(0)};an.onfinish=fim;setTimeout(fim,2100)}
 else{op.pronto&&op.pronto();show(0)}
 return fecha}

return{chama,abre,carrega,telas,diagnostico,economia,pacote,abertas,comMotivo,motivos,hora,info,foto,preco,lugar,perfil,periodo,cada,porDia,dias,melhorDia,palavras,vitrine,provas,fala,quemFala}})();
