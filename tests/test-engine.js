// Autoteste do motor: node test-engine.js
const assert = require("assert");
global.window = globalThis;
require("../data.js"); require("../engine.js");
const E = globalThis.MMXEngine, M = globalThis.MMX;

for (const c of Object.keys(M.classes)) {
  M.classes[c].builds.forEach((b, i) => {
    for (const [s] of b.alvo) assert(M.skills[s], `${c}: skill ${s} inexistente`);
    for (const [s, r] of b.alvo) assert(E.capRank(c, s) >= r, `${c} build ${i}: ${s} ${r} acima do limite da classe`);
    const p = E.plano(c, i);
    let total = 0; p.niveis.forEach(n => Object.values(n.gastos).forEach(v => total += v));
    assert(total <= 3 * 29, `${c}: gastou ${total}`);
    for (const s in p.final) assert(p.final[s] <= 25, "passou de 25");
    // nunca passa do teto sem treino
    for (const n of p.niveis) for (const s in n.val) { const t = p.treinado[s]; assert(n.val[s] <= 25); }
  });
}
for (const s in M.mestres) for (const r of [2, 3, 4]) assert(M.mestres[s].some(m => m[0] === r), `${s} sem mestre ${r}`);

const p = E.plano("freemage", 0);
const prime = p.metas.find(m => m.skill === "prime" && m.rank === 2);
assert.strictEqual(prime.nivel, 3, "Prime Expert no nível 3, como o guia recomenda");
console.log("Mago Livre — metas:", p.metas.map(m => `${m.skill}:${m.rank}@${m.nivel}`).join(" "));
const a = E.analisar(["crusader", "bladedancer", "ranger", "freemage"]);
console.log("Grupo Duas Armas nota", a.nota, a.dicas.map(d => d.tipo).join(","));
assert(a.nota > 70);
assert(E.analisar([]).nota === 0);
const o = E.analisar(["hunter","barbarian","runepriest","freemage"], [0,0,0,1]);
assert(!o.dicas.some(d => d.t.startsWith("Grupo de duas mãos")), "com Runepriest não deve sugerir trocar o Mago Livre");
assert(o.nota >= 90);
for (const g of M.grupos) if (g.builds) g.builds.forEach((b, i) => assert(M.classes[g.classes[i]].builds[b], g.nome + ": build inexistente"));
const ca = E.contratadosPorAto(E.analisar(["hunter","barbarian","runepriest","freemage"], [0,0,0,1]));
assert(ca.length === 4 && ca.every(a => a.escolhidos.length === 2), "2 contratados por ato");
assert.deepStrictEqual(ca.map(a => a.escolhidos.map(h => h.h).join("+")), ["Kengi+Rosalie","Edwin+Zhin","Edwin ou Haji+Zhin","Edwin ou Haji+Zhin"]);
const semCura = E.contratadosPorAto(E.analisar(["barbarian","hunter","mercenary","bladedancer"]));
assert(semCura[1].escolhidos.some(h => h.h === "Alesia"), "sem Ressurreição deve sugerir Alesia");
assert(semCura[2].escolhidos.some(h => h.h === "Karim") || semCura[2].escolhidos.some(h => h.h === "Alesia"));
for (const c of Object.keys(M.classes)) {
  const C = M.classes[c], n = C.raca === "human" ? 4 : 2;
  assert(C.fixas.length === 2 && C.fixas.every(s => E.capRank(c, s) > 0), c + ": fixas fora da classe");
  C.builds.forEach((b, i) => { const es = E.escolhasIniciais(c, i);
    assert.strictEqual(es.length, n, `${c}/${i}: ${es.length} escolhas`);
    assert(es.every(s => E.capRank(c, s) > 0 && !C.fixas.includes(s)), `${c}/${i}: escolha inválida ${es}`);
    assert.strictEqual(new Set(es).size, n, `${c}/${i}: escolha repetida`); });
}
console.log("OK");
