import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
const q=readFileSync(new URL('../quiz/index.html',import.meta.url),'utf8');
test('o link da política aponta pra uma página que existe e está completa',()=>{
 const c=(q.match(/ privacidade:'([^']+)'/)||[])[1];assert.ok(c);const f=new URL('..'+c+'index.html',import.meta.url);assert.ok(existsSync(f));
 const p=readFileSync(f,'utf8');assert.match(p,/CNPJ \d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/);assert.doesNotMatch(p,/<mark>|\[[A-Z ]{4,}\]/)});
test('recusar desliga a Meta e o Clarity juntos',()=>{
 assert.match(q,/RM\.responde\(false\);semClarity\(\)/);assert.match(q,/RM\.responde\(sim\);if\(!sim\)semClarity\(\)/);assert.match(q,/mkt===false/)});
test('o nome da pessoa sai escondido nas gravações do Clarity',()=>{const t=q+readFileSync(new URL('../quiz/stories.js',import.meta.url),'utf8');
 assert.match(t,/<bdi data-clarity-mask="true">/);assert.equal((t.match(/esc\((S\.|op\.)?a\.name/g)||[]).length,1,'fora do campo de digitar, escreva o nome com chama()')});
