import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const text=readFileSync("content.js","utf8");
const ctx=vm.createContext({});
const d=vm.runInContext(text+"\nCONTENT",ctx);
assert.equal(d.status,"demo","Los ejemplos deben quedar identificados como demostración");
assert.equal(d.topics.length,5,"Se esperan cinco temas ilustrativos");
assert.equal(d.cards.length,66,"El conjunto de demostración debe contener 66 tarjetas");
const ids=new Set(d.cards.map(v=>v.id));
assert.equal(ids.size,d.cards.length,"No debe haber tarjetas duplicadas");
const topics=new Set(d.topics.map(t=>t.id));
for(const v of d.cards){
  assert.ok(topics.has(v.topic),"Tema desconocido en "+v.id);
  assert.ok(v.pt&&v.es&&Array.isArray(v.alternates),"Formato incorrecto en "+v.id);
}
const byId=id=>d.cards.find(v=>v.id===id);
assert.equal(byId("s07").pt,"Obrigado.");
assert.equal(byId("s08").pt,"Obrigada.");
assert.equal(byId("s07").alternates.length,0);
assert.equal(byId("s08").alternates.length,0);
assert.equal(byId("n16").pt,"dezasseis");
assert.equal(byId("n16").alternates[0],"dezesseis");
const html=readFileSync("index.html","utf8");
assert.match(html,/Versión de demostración/);
assert.match(html,/Temas_portugues/);
assert.match(readFileSync("README.md","utf8"),/No ha sido posible acceder/);
console.log("✔ Demostración identificada, 66 tarjetas, 5 temas y datos verificados.");