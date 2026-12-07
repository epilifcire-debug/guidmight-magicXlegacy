// Lógica do guia: plano de evolução por nível e análise do grupo. Sem DOM — testável no Node.
(function (root) {
  const D = () => root.MMX;

  function capRank(cls, skill) {
    const c = D().classes[cls].caps;
    return c.G.includes(skill) ? 4 : c.M.includes(skill) ? 3 : c.E.includes(skill) ? 2 : 0;
  }

  // Menor nível em que dá para treinar `rank` em `skill` (pela cidade do mestre mais cedo)
  function gate(skill, rank) {
    if (rank <= 1) return 1;
    const ms = D().mestres[skill].filter(m => m[0] === rank);
    let lv = Math.min(...ms.map(m => D().locais[m[2]] ?? 20));
    if (rank === 4) lv = Math.max(lv, D().gmNivelMin);
    return lv;
  }
  function mestreMaisCedo(skill, rank) {
    return D().mestres[skill].filter(m => m[0] === rank).sort((a, b) => (D().locais[a[2]] ?? 20) - (D().locais[b[2]] ?? 20))[0];
  }

  // Escolhas da criação: as que o guia de builds indica ("Start:"); sem isso, as próximas skills da build,
  // guardando a última vaga para uma arma de distância (o guia recomenda todos começarem com arco ou besta).
  function escolhasIniciais(cls, buildIdx = 0) {
    const C = D().classes[cls], b = C.builds[buildIdx], n = C.raca === "human" ? D().criacao.escolhasHumano : D().criacao.escolhas;
    if (b.inicio) return b.inicio;
    let l = [...new Set(b.alvo.map(a => a[0]))].filter(s => !C.fixas.includes(s));
    const tiro = ["bow", "crossbow"].filter(s => capRank(cls, s) && !C.fixas.includes(s)).sort((a, z) => capRank(cls, z) - capRank(cls, a))[0];
    const temTiro = C.fixas.some(s => s === "bow" || s === "crossbow");
    l = l.slice(0, n);
    if (tiro && !temTiro && !l.includes(tiro)) l[n - 1] = tiro;
    return l.slice(0, n);
  }

  // Simula a distribuição de pontos nível a nível seguindo a ordem de prioridade da build.
  function plano(cls, buildIdx = 0, ptsNivel = D().ptsPorNivel, nivelMax = 30) {
    const C = D().classes[cls], b = C.builds[buildIdx], R = D().rankPts;
    const alvo = b.alvo.filter(([s, r]) => capRank(cls, s) >= r);
    const val = {}, trein = {}; // valor do skill e rank treinado
    const niveis = [];
    // Nível 1 (criação): as 2 fixas da classe + as escolhas (2; humano 4), todas com 1 ponto
    const escolhas = escolhasIniciais(cls, buildIdx);
    [...C.fixas, ...escolhas].forEach(s => { val[s] = 1; trein[s] = 1; });
    let sobra = 0;
    niveis.push({ nivel: 1, gastos: {}, fixas: C.fixas, escolhas, treinos: [], val: { ...val } });

    for (let L = 2; L <= nivelMax; L++) {
      let pts = ptsNivel + sobra; sobra = 0;
      const gastos = {}, treinos = [];
      const treinar = () => { // treina tudo que já tem pontos e mestre acessível
        for (const s in val) {
          let r = trein[s] || 0;
          while (r < 4 && val[s] >= R[r + 1] && capRank(cls, s) >= r + 1 && gate(s, r + 1) <= L && alvo.some(([as, ar]) => as === s && ar >= r + 1)) {
            r++; trein[s] = r; const m = mestreMaisCedo(s, r); treinos.push({ skill: s, rank: r, mestre: m });
          }
        }
      };
      treinar();
      while (pts > 0) {
        let dado = false;
        for (const [s, r] of alvo) {
          const v = val[s] || 0, t = trein[s] || 0;
          if (t >= r) continue; // meta atingida
          const teto = Math.min(R[r], t >= 1 ? R[Math.min(t + 1, 4)] : R[1]);
          if (v < teto) { val[s] = v + 1; if (!trein[s]) trein[s] = 1; gastos[s] = (gastos[s] || 0) + 1; pts--; dado = true; break; }
        }
        if (!dado) break;
        treinar();
      }
      sobra = pts;
      niveis.push({ nivel: L, gastos, treinos, sobra, val: { ...val } });
    }
    const metas = alvo.map(([s, r]) => {
      const n = niveis.find(x => x.treinos.some(t => t.skill === s && t.rank === r));
      return { skill: s, rank: r, nivel: r === 1 ? 1 : n ? n.nivel : null };
    });
    return { classe: cls, build: b, niveis, metas, final: { ...val }, treinado: { ...trein } };
  }

  function analisar(grupo, builds = []) {
    const M = D(), cl = grupo.filter(Boolean);
    const papeis = {}; cl.forEach(c => M.classes[c].papeis.forEach(p => papeis[p] = (papeis[p] || 0) + 1));
    const nasBuilds = cl.map((c, i) => M.classes[c].builds[builds[i] || 0].alvo);
    const chaves = M.chaves.map(k => {
      const quem = [];
      cl.forEach((c, i) => {
        const cap = capRank(c, k.skill);
        if (cap >= k.rank) quem.push({ c, i, build: nasBuilds[i].some(([s, r]) => s === k.skill && r >= k.rank) });
      });
      return { ...k, quem, ok: quem.some(q => q.build) ? 1 : quem.length ? 0.6 : 0 };
    });
    const totalPeso = M.chaves.reduce((a, k) => a + k.peso, 0);
    const cobertura = chaves.reduce((a, k) => a + k.peso * k.ok, 0) / totalPeso;
    const frente = (papeis.tank || 0) + (papeis.fisico || 0);
    let papelPts = 0;
    if (frente >= 2) papelPts += 10; else if (frente === 1) papelPts += 4;
    if (papeis.mago) papelPts += 8;
    if (papeis.cura) papelPts += 7;
    const nota = cl.length ? Math.round(cobertura * 75 + papelPts) : 0;

    const has = c => cl.includes(c), n = c => cl.filter(x => x === c).length;
    const dicas = [];
    const ok = (t) => dicas.push({ tipo: "ok", t }), av = (t) => dicas.push({ tipo: "aviso", t });
    if (has("freemage") && (has("bladedancer") || has("ranger"))) ok("Combo do Agony: o Mago Livre aplica Agony e quem usa duas adagas (Dançarino/Patrulheiro) dispara o dano a cada golpe. É o melhor mata-chefe do jogo.");
    if ((has("mercenary") || has("defender")) && cl.filter(c => M.classes[c].papeis.includes("fisico")).length >= 2) ok("Flawless Assault (Warfare GM do Mercenário/Defensor) deixa o alvo sem bloquear: os outros guerreiros batem livre.");
    if (has("runepriest") && has("freemage")) ok("Runepriest + Mago Livre é a dupla de magos recomendada: Fogo/Terra/Luz de um lado, Prime/Água/Negra do outro.");
    if (has("druid") && (has("runepriest") || has("freemage"))) av("O Druida rende mais como mago ÚNICO. Com dois magos, o guia prefere Runepriest + Mago Livre.");
    if (has("shaman") && !has("runepriest")) av("O Xamã não tem Prime (sem Identify) nem Magia Negra. Só vale ao lado de um Runepriest com Fogo GM, Luz Master e Prime Expert.");
    if ((has("barbarian") || has("mercenary")) && has("freemage") && !has("bladedancer") && !has("ranger") && !has("runepriest")) av("Grupo de duas mãos: o Druida costuma ser melhor mago que o Mago Livre (o Agony precisa de muitos golpes).");
    if (has("barbarian") && has("defender")) ok("Bárbaro + Defensor: dê a relíquia de maça de uma mão ao Defensor e use lança de duas mãos no Bárbaro.");
    if (frente < 2 && cl.length >= 3) av("Pouca linha de frente: no máximo 1 personagem de corpo a corpo. Emboscadas vão castigar os magos.");
    if (!papeis.mago && cl.length >= 3) av("Nenhum mago: faltam buffs essenciais (Liquid Membrane, Stone Skin, Identify).");
    if ((papeis.mago || 0) >= 3) av("Três magos ou mais: grupo frágil e com pouco dano físico no começo.");
    if (!papeis.cura && cl.length >= 3) av("Ninguém cura bem: contrate a Alesia em Seahaven (revive 1x/dia) e leve muitas poções.");
    if (has("bladedancer") && !has("freemage")) av("Dançarino sem Mago Livre: prefira a build de duas espadas (o Agony é o que faz as adagas brilharem).");
    if (n("freemage") > 1 || n("crusader") > 1 || n("druid") > 1) av("Classe repetida: as duas cópias disputam as mesmas habilidades e relíquias.");

    const racas = {}; cl.forEach(c => { const r = M.classes[c].raca; racas[r] = (racas[r] || 0) + 1; });
    return { nota, papeis, chaves, dicas, racas, cobertura };
  }

  // 2 contratados por ato: os "sempre" valem, mas um "falta:x" entra na frente quando o grupo não tem x numa build.
  function contratadosPorAto(analise) {
    const ok = id => (analise.chaves.find(k => k.id === id) || { ok: 1 }).ok === 1;
    return D().atos.map(a => {
      const falta = a.cand.filter(c => c.se.startsWith("falta:") && !ok(c.se.slice(6)));
      const sempre = a.cand.filter(c => c.se === "sempre");
      const escolhidos = [sempre[0], ...falta, ...sempre.slice(1)].filter(Boolean).slice(0, 2);
      return { ...a, escolhidos };
    });
  }

  root.MMXEngine = { capRank, gate, plano, analisar, mestreMaisCedo, contratadosPorAto, escolhasIniciais };
})(typeof window !== "undefined" ? window : globalThis);
