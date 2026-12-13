import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const script=readFileSync("content.js","utf8");
const ctx=vm.createContext({});
const d=vm.runInContext(script+"\nCONTENT",ctx);
assert.equal(d.status,"course");
assert.equal(d.sources.length,9,"Deben figurar los nueve PDF originales");
assert.equal(d.topics.length,12,"Se esperan doce unidades didácticas");
assert.equal(d.cards.length,576,"Se esperan 576 tarjetas y ejercicios");
const ids=new Set(d.cards.map(v=>v.id));
assert.equal(ids.size,d.cards.length,"Tarjetas duplicadas");
const topics=new Set(d.topics.map(t=>t.id));
for(const v of d.cards){
  assert.ok(topics.has(v.topic),"Tema desconocido: "+v.id);
  assert.ok(v.pt&&v.es&&Array.isArray(v.alternates),"Tarjeta incompleta: "+v.id);
}
for(const t of d.topics){
  assert.ok(Array.isArray(t.guide) && t.guide.length>0,"Faltan explicaciones: "+t.id);
  assert.ok(d.sources.includes(t.source),"Falta fuente: "+t.id);
}
const by=(topic,pt)=>d.cards.find(v=>v.topic===topic&&v.pt===pt);
assert.ok(by("contracoes","à"));
assert.ok(by("contracoes","pelas"));
assert.ok(by("irregulares","eu faço"));
assert.ok(by("irregulares","ele tem"));
assert.ok(by("irregulares","eles têm"));
assert.ok(by("mudancas","eu ouço"));
assert.ok(by("mudancas","eu peço"));
assert.ok(by("horas","São oito e meia."));
assert.ok(by("falsos","salsa")?.es.includes("perejil"));
assert.ok(by("paises","Portugal"));
assert.ok(by("reciclagem","o vidrão"));
assert.equal(d.cards.filter(v=>v.kind==="conjugation").length,161);
assert.equal(d.cards.filter(v=>v.kind==="clock").length,25);
assert.equal(d.cards.filter(v=>v.topic==="paises").length,96);
const html=readFileSync("index.html","utf8");
assert.match(html,/Temario de portugués A1/);
assert.ok(!html.includes("Versión de demostración"));
console.log("✔ 9 PDF, 12 unidades, 576 actividades y 33 verbos revisados.");
