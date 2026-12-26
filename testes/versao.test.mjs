// o navegador guarda js e css por 4 horas: o ?v= muda com o conteúdo, pra ninguém misturar versão velha com nova
import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';
const pagina=readFileSync('quiz/index.html','utf8');
for(const f of ['stories.css','stories.js','meta.js'])test('versão de '+f+' em quiz/index.html',()=>{const v=createHash('sha256').update(readFileSync('quiz/'+f)).digest('hex').slice(0,8);
 assert.ok(pagina.includes(`="/quiz/${f}?v=${v}"`),`em quiz/index.html, use /quiz/${f}?v=${v}`)});
