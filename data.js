// Banco de dados do Guia MMX Legacy — montado a partir dos arquivos enviados (Introduction, Walkthrough, Skills & Trainers, Quests…)
window.MMX = {
version: "v1.0.6",
fontes: "Dados conferidos entre: Walkthrough de r.c. bohn (2014), guia de builds da Steam (Introduction), game-maps.com, gamepressure.com, FAQ de Jake Zahn (v1.5) e lista de treinadores da Steam. Em caso de conflito vale o que 2+ fontes confirmam.",
ptsPorNivel: 3,
criacao: { atributos: 5, escolhas: 2, escolhasHumano: 4 }, // fixas da classe já vêm com 1 ponto; escolhas também entram com 1
// Exemplos reais de criação (Walkthrough de r.c. bohn): atributos depois de gastar os 5 pontos
exemplosCriacao: {
  bladedancer: { vida: 98, mana: 24, might: 10, magic: 5, perception: 7, destiny: 12, vitality: 11, spirit: 3 },
  runepriest: { vida: 78, mana: 70, might: 6, magic: 12, perception: 6, destiny: 4, vitality: 8, spirit: 12 },
  freemage: { vida: 58, mana: 78, might: 4, magic: 16, perception: 4, destiny: 7, vitality: 6, spirit: 11 },
  crusader: { vida: 85, mana: 48, might: 10, magic: 7, perception: 5, destiny: 9, vitality: 10, spirit: 7 }
},
rankPts: { 1: 1, 2: 7, 3: 15, 4: 25 }, // Novato, Expert, Master, Grão-Mestre
rankNome: { 1: "Novato", 2: "Expert", 3: "Master", 4: "Grão-Mestre" },
rankSigla: { 1: "N", 2: "E", 3: "M", 4: "GM" },

// Nível aproximado em que o grupo chega a cada lugar (Introduction: Seahaven ~12, The Crag 14+, Karthal 19+; GM só após promoção)
locais: {
  "Sorpigal": 1, "Ashen Hills": 3, "Tirya Bay": 6, "Castle Portmeyron": 8, "Seahaven": 12, "The Crag": 14,
  "Karthal Harbour": 19, "Karthal Slums": 19, "Karthal Sewers": 20, "Yon-Chall Forest": 16, "Navea Plains": 18,
  "Navea Delta": 20, "Dubra Scrubland": 20, "Desolate Wilds": 20, "Vantyr Range": 22, "Wyslin Jungle": 22,
  "Shadow Woods": 18, "Halloth Grove": 20, "Minho Marshes": 22, "Menthil Coast": 22, "Elemental Forge": 20,
  "Tomb of a Thousand Terrors": 24, "Lost City": 24, "Tower of Enigma": 22
},
gmNivelMin: 20,

racas: {
  human: { nome: "Humano", deus: "Ylath (Ar)", bonus: ["Filhos de Ylath: +10 resistência a Ar", "Aprendiz Rápido: +2 pontos de skill na criação"], txt: "A raça mais jovem de Ashan, curiosa e inquieta. O Aprendiz Rápido ajuda muito no começo." },
  elf: { nome: "Elfo", deus: "Sylanna (Terra)", bonus: ["Filhos de Sylanna: +10 resistência a Terra", "Ágil: +5 de esquiva"], txt: "Graciosos e pacientes. Quase sempre vale ter um (ou dois) pelo dano que causam." },
  dwarf: { nome: "Anão", deus: "Arkath (Fogo)", bonus: ["Filhos de Arkath: +10 resistência a Fogo", "Robusto: +1 de vida extra por ponto de Vitalidade"], txt: "Robusto deixa até o mago resistente — por isso o Runepriest aguenta muito mais que outros magos." },
  orc: { nome: "Orc", deus: "Sangue demoníaco", bonus: ["Feroz: +20 de dano crítico", "Indomável: 20% de chance de evitar status negativos"], txt: "Ótimos bônus raciais. Bárbaro e Caçador são bons; o Xamã fica atrás do Runepriest." }
},

// papéis: tank, fisico, distancia, mago, suporte, cura
classes: {
  mercenary: { fixas: ["sword","medium"], nome: "Mercenário", en: "Mercenary", raca: "human", promo: "Windsword", papeis: ["fisico"],
    caps: { G: ["medium","warfare","dodge"], M: ["crossbow","dagger","mace","axe","sword","spear","heavy","shield","twohanded","dual","endurance"], E: ["bow","arcane","air"] },
    habPromo: ["Golpe Perfeito: contra inimigo com vida cheia, o 1º golpe sempre acerta e é crítico", "Investida Windsword: usa toda a mana para mover e ainda agir"],
    lore: "Vêm das Cidades Livres, seguidores de Ylath, o Dragão do Ar.",
    resumo: "Não faz GM em arma nenhuma: o dano vem do Warfare GM (Flawless Assault). Use arma de duas mãos que bate forte (Machado = mais dano, Espada = mais consistente).",
    builds: [
      { nome: "Duas mãos + Resistência", alvo: [["warfare",2],["axe",2],["twohanded",2],["endurance",2],["dodge",2],["medium",2],["axe",3],["twohanded",3],["endurance",3],["warfare",3],["warfare",4]], attr: "3 Poder (Might), 1 Vitalidade", dica: "Suba Espírito até 10 primeiro; volte a subir Espírito depois da promoção." },
      { nome: "Duas mãos + Esquiva GM", alvo: [["warfare",2],["axe",2],["twohanded",2],["dodge",2],["medium",2],["axe",3],["twohanded",3],["dodge",3],["warfare",3],["warfare",4],["dodge",4]], attr: "3 Poder, 1 Vitalidade", dica: "Esquiva GM dá contra-ataque, mas sem Resistência você sofre mais com magia." },
      { nome: "Duas mãos + Besta", alvo: [["warfare",2],["axe",2],["twohanded",2],["crossbow",2],["endurance",2],["axe",3],["twohanded",3],["crossbow",3],["endurance",3],["warfare",3],["warfare",4]], attr: "1 Poder, 2 Percepção, 1 Vitalidade", dica: "Menos resistente, mas ganha bons tiros à distância." }
    ] },
  crusader: { fixas: ["sword","light"], nome: "Cruzado", en: "Crusader", raca: "human", promo: "Paladin", papeis: ["tank","fisico","cura","suporte"],
    caps: { G: ["sword","heavy","arcane","light"], M: ["mace","medium","shield","warfare","endurance"], E: ["crossbow","dodge","focus","mysticism"] },
    habPromo: ["Imposição de Mãos: usa toda a mana para curar vida com base na mana gasta", "Mandato dos Céus: armas do grupo causam dano extra de Luz"],
    lore: "Sacerdotes-guerreiros de Elrath, espalhando a Luz e combatendo o mal.",
    resumo: "Híbrido de espada e cura. Traz Celestial Armor (um dos melhores feitiços do jogo) e Ressurreição. Melhor 'tanque' que o Defensor porque protege o grupo de dano em área.",
    builds: [
      { nome: "Híbrido completo (cura)", inicio: ["shield","warfare","medium","crossbow"], alvo: [["sword",2],["light",2],["shield",2],["warfare",2],["medium",2],["arcane",2],["light",3],["sword",3],["shield",3],["light",4],["sword",4]], attr: "1 Poder, 1 Magia, 1 Vitalidade, 1 Espírito", dica: "Use esta se ninguém mais cura o grupo." },
      { nome: "Espada (com mago curandeiro)", alvo: [["sword",2],["light",2],["shield",2],["warfare",2],["medium",2],["endurance",2],["arcane",2],["light",3],["sword",3],["shield",3],["sword",4]], attr: "2 Poder, 1 Vitalidade, Espírito/Poder alternando", dica: "Cura só com Imposição de Mãos; foca em Celestial Armor e Ressurreição. Procure espada de 'mana drain' na loja de armas de Seahaven." }
    ] },
  freemage: { fixas: ["focus","prime"], nome: "Mago Livre", en: "Freemage", raca: "human", promo: "Archmage", papeis: ["mago","suporte"],
    caps: { G: ["focus","air","dark","prime"], M: ["arcane","mysticism","fire","water","earth","light"], E: ["crossbow","dagger","dodge","endurance"] },
    habPromo: ["Parar o Tempo: inimigos fora do seu quadrado não atacam, nem se movem, nem podem ser atacados por 1 turno"],
    lore: "Magos que deixaram as Sete Cidades para viver nas Cidades Livres, atrás de ruínas e saber perdido.",
    resumo: "O único com Magia Negra GM (Agony = mata-chefe) e Sleep. Implosion é o dano principal. Suba Prime para Expert no nível 3 por causa do Identify.",
    builds: [
      { nome: "Agony (grupo de adagas)", inicio: ["dark","water","fire","crossbow"], alvo: [["prime",2],["focus",2],["water",2],["dark",2],["fire",2],["water",3],["prime",3],["dark",3],["fire",3],["prime",4],["dark",4]], attr: "2 Magia, 1 Vitalidade, 1 Espírito", dica: "Para grupo com 2 usuários de duas adagas. Aplique Agony nos chefes." },
      { nome: "Dupla de magos (com Runepriest)", inicio: ["air","water","dark","crossbow"], alvo: [["prime",2],["focus",2],["water",2],["air",2],["dark",2],["water",3],["air",3],["prime",3],["focus",3],["prime",4],["focus",4]], attr: "2 Magia, 1 Vitalidade, 1 Espírito", dica: "O Runepriest fica com Fogo e Terra. Focus GM = ataque corpo a corpo que nunca erra." }
    ] },
  bladedancer: { fixas: ["sword","dual"], nome: "Dançarino das Lâminas", en: "Bladedancer", raca: "elf", promo: "Blademaster", papeis: ["fisico"],
    caps: { G: ["dagger","sword","dual","dodge"], M: ["warfare","endurance"], E: ["bow","medium","arcane","earth"] },
    habPromo: ["Cleave: ganha um ataque extra ao matar um inimigo", "Carnage: ataca todos os inimigos ao redor por 50 de mana"],
    lore: "Elite dos guerreiros silvanos: evasão e ação rápida em vez de força bruta.",
    resumo: "Muito dano. Com duas adagas + Agony do Mago Livre derrete chefes. Use espadas até ter Adaga Expert (golpe extra).",
    builds: [
      { nome: "Duas adagas", inicio: ["dagger","bow"], alvo: [["sword",1],["dual",2],["dagger",2],["dodge",2],["warfare",2],["endurance",2],["dual",3],["dagger",3],["endurance",3],["dodge",3],["dagger",4],["dual",4]], attr: "3 Poder, 1 Vitalidade", dica: "Espírito até 10 primeiro. Combine com Mago Livre de Magia Negra GM." },
      { nome: "Duas adagas + Esquiva GM", alvo: [["sword",1],["dual",2],["dagger",2],["dodge",2],["warfare",2],["dual",3],["dagger",3],["dodge",3],["dagger",4],["dual",4],["dodge",4]], attr: "3 Poder, 1 Vitalidade", dica: "Mais dano (contra-ataque), mais frágil contra magia." },
      { nome: "Duas espadas", inicio: ["warfare","bow"], alvo: [["sword",2],["dual",2],["dodge",2],["warfare",2],["endurance",2],["sword",3],["dual",3],["endurance",3],["dodge",3],["sword",4],["dual",4]], attr: "3 Poder, 1 Vitalidade", dica: "Combine com Mercenário/Defensor (Flawless Assault) para seus golpes não serem bloqueados." }
    ] },
  ranger: { fixas: ["dagger","bow"], nome: "Patrulheiro", en: "Ranger", raca: "elf", promo: "Warden", papeis: ["fisico","distancia","suporte"],
    caps: { G: ["bow","dagger","dodge","endurance"], M: ["sword","medium","dual","air","earth"], E: ["warfare","arcane","mysticism"] },
    habPromo: ["Point Blank Shot: dano total com arco contra todos os inimigos à frente do grupo"],
    lore: "Irollan errantes que buscam a perfeição no arco.",
    resumo: "A classe utilitária favorita do guia: dano de adaga + Magia da Terra Master (Stone Skin, Poison Cloud, Acid Splash).",
    builds: [
      { nome: "Adagas + Terra (suporte)", inicio: ["earth","dual"], alvo: [["earth",2],["dual",2],["dagger",2],["dodge",2],["endurance",2],["earth",3],["dual",3],["dagger",3],["endurance",3],["dodge",3],["dagger",4]], attr: "2 Poder, 1 Vitalidade, 1 Espírito", dica: "Nos chefes: Acid Splash. Em emboscadas: Stone Skin." },
      { nome: "Arco + Adagas (híbrido)", inicio: ["dual","warfare"], alvo: [["bow",2],["dual",2],["dagger",2],["endurance",2],["dodge",2],["bow",3],["dual",3],["dagger",3],["endurance",3],["bow",4],["dagger",4]], attr: "1 Poder, 2 Percepção, 1 Vitalidade", dica: "Depois do Point Blank Shot, suba Espírito em vez de Destino. Precisa de outro com Terra Master." }
    ] },
  druid: { fixas: ["water","earth"], nome: "Druida", en: "Druid", raca: "elf", promo: "Druid Elder", papeis: ["mago","suporte","cura"],
    caps: { G: ["mysticism","water","earth","prime"], M: ["dodge","endurance","arcane","focus","air","light"], E: ["bow","dagger","spear","medium","twohanded"] },
    habPromo: ["Harmonia: impede inimigos à distância que não estão ao seu lado de atacar", "Nutrir: cura o personagem mais ferido todo turno por 4+ turnos"],
    lore: "Sacerdotes de Sylanna, a Dragoa da Terra; controlam a magia dos elementos.",
    resumo: "Mago de suporte excelente para grupo com UM mago só. Combine com Defensor ou Batedor (Fogo Expert para Burning Determination).",
    builds: [
      { nome: "Suporte (mago único)", inicio: ["prime","bow"], alvo: [["prime",2],["water",2],["earth",2],["light",2],["air",2],["focus",2],["water",3],["earth",3],["light",3],["air",3],["water",4]], attr: "2 Magia, 1 Vitalidade, 1 Espírito", dica: "Prime Expert = Identify. Terra Master (não precisa GM)." }
    ] },
  defender: { fixas: ["axe","shield"], nome: "Defensor", en: "Defender", raca: "dwarf", promo: "Shield Guard", papeis: ["tank","fisico"],
    caps: { G: ["axe","heavy","shield","warfare"], M: ["mace","medium","endurance"], E: ["crossbow","dodge","arcane","fire"] },
    habPromo: ["Muralha de Escudos: só bloqueios bem-sucedidos gastam tentativas de bloqueio"],
    lore: "Do clã Grimsteel, resistentes como rocha, com escudos que parecem muralhas.",
    resumo: "O mais resistente do jogo. Vale pelo Fogo Expert (Burning Determination, Inner Fire) e pelo Warfare GM (Flawless Assault com maça atordoa). Rende mais no fim do jogo.",
    builds: [
      { nome: "Escudo + Maça + Fogo", inicio: ["warfare","crossbow"], alvo: [["warfare",2],["shield",2],["mace",2],["fire",2],["medium",2],["arcane",2],["shield",3],["mace",3],["warfare",3],["warfare",4],["shield",4]], attr: "3 Poder, 1 Vitalidade", dica: "Espírito até 10 primeiro. Todos os elixires de Espírito/Mana vão para ele." }
    ] },
  scout: { fixas: ["crossbow","axe"], nome: "Batedor", en: "Scout", raca: "dwarf", promo: "Pathfinder", papeis: ["fisico","distancia","suporte"],
    caps: { G: ["crossbow","axe","medium","endurance"], M: ["mace","spear","shield","dual","warfare","dodge","arcane","fire","light"], E: ["mysticism"] },
    habPromo: ["Longo Alcance: +2 de alcance na besta", "Tiro que Prende: o primeiro alvo atingido pela besta fica preso por 1 turno"],
    lore: "Clã Winterwind: os anões mais sociáveis, viajantes experientes.",
    resumo: "Útil quando falta Luz E Fogo no grupo. Machados duplos + suporte, ou besta GM para grupo à distância.",
    builds: [
      { nome: "Machados + Luz/Fogo", alvo: [["axe",2],["dual",2],["light",2],["fire",2],["warfare",2],["medium",2],["arcane",2],["light",3],["axe",3],["dual",3],["axe",4]], attr: "1 Poder, 1 Destino, 1 Vitalidade, 1 Espírito", dica: "Celestial Armor + Ressurreição + Burning Determination." },
      { nome: "Besta + Machados (à distância)", inicio: ["dual","warfare"], alvo: [["crossbow",2],["dual",2],["axe",2],["endurance",2],["dodge",2],["crossbow",3],["axe",3],["dual",3],["endurance",3],["crossbow",4],["axe",4]], attr: "1 Poder, 1 Destino, 1 Percepção, 1 Vitalidade", dica: "Para grupo híbrido à distância." }
    ] },
  runepriest: { fixas: ["spear","fire"], nome: "Sacerdote Rúnico", en: "Runepriest", raca: "dwarf", promo: "Runelord", papeis: ["mago","cura","suporte"],
    caps: { G: ["focus","fire","earth","light"], M: ["mace","spear","shield","arcane","mysticism","air","prime"], E: ["dagger","medium","dodge","endurance","crossbow"] },
    habPromo: ["Runa Ardente: dano todo turno no quadrado alvo e vizinhos por 3 turnos (fere o grupo também!)"],
    lore: "Clã Deepflame: crianças de olhos dourados criadas como magos de batalha de Arkath.",
    resumo: "Mago ofensivo com vida de anão. Fogo GM = dano em área absurdo. Par ideal do Mago Livre.",
    builds: [
      { nome: "Fogo + Focus (com Mago Livre)", inicio: ["light","crossbow"], alvo: [["light",2],["fire",2],["focus",2],["earth",2],["shield",2],["fire",3],["light",3],["earth",3],["focus",3],["fire",4],["focus",4]], attr: "2 Magia, 1 Vitalidade, 1 Espírito", dica: "Dano único: ataque com o Magical Focus." },
      { nome: "Mago único", alvo: [["prime",2],["fire",2],["light",2],["earth",2],["air",2],["fire",3],["light",3],["earth",3],["air",3],["fire",4],["light",4]], attr: "2 Magia, 1 Vitalidade, 1 Espírito", dica: "Não é o recomendado, mas funciona: Luz GM e Prime Expert para Identify." }
    ] },
  barbarian: { fixas: ["mace","twohanded"], nome: "Bárbaro", en: "Barbarian", raca: "orc", promo: "Warmonger", papeis: ["fisico","tank"],
    caps: { G: ["mace","spear","twohanded","endurance"], M: ["bow","axe","dual","warfare"], E: ["medium","dodge","arcane"] },
    habPromo: ["Fúria de Sangue: +1% de dano para cada 1% de vida perdida"],
    lore: "O guerreiro orc por excelência: corre direto pro inimigo.",
    resumo: "Bate uma vez, mas bate forte. Lança de duas mãos é o melhor (dano + bloqueios). Warfare Expert para Unstoppable Assault.",
    builds: [
      { nome: "Lança de duas mãos", inicio: ["warfare","bow"], alvo: [["warfare",2],["spear",2],["twohanded",2],["endurance",2],["spear",3],["twohanded",3],["endurance",3],["spear",4],["twohanded",4],["endurance",4]], attr: "3 Poder, 1 Vitalidade", dica: "Espírito até 10 primeiro." },
      { nome: "Maça + Duas armas", alvo: [["warfare",2],["mace",2],["dual",2],["endurance",2],["arcane",2],["medium",2],["mace",3],["dual",3],["endurance",3],["mace",4],["endurance",4]], attr: "3 Poder, 1 Vitalidade", dica: "Para usar a relíquia de maça de uma mão (golpe extra)." },
      { nome: "Machado de duas mãos", alvo: [["warfare",2],["axe",2],["twohanded",2],["endurance",2],["axe",3],["twohanded",3],["endurance",3],["twohanded",4],["endurance",4]], attr: "3 Poder, 1 Vitalidade (a partir do nível 29: 2 Poder, 1 Destino, 1 Vitalidade)", dica: "Procure machados de duas mãos 'relentless'." }
    ] },
  hunter: { fixas: ["spear","dodge"], nome: "Caçador", en: "Hunter", raca: "orc", promo: "Marauder", papeis: ["fisico","distancia"],
    caps: { G: ["spear","dodge","endurance","arcane"], M: ["bow","dagger","mace","twohanded","dual","air"], E: ["medium","shield","warfare","mysticism"] },
    habPromo: ["Armadilha Paralisante: armadilha que fere e reduz ataques", "Arpão: arremessa a arma até 4 de alcance e puxa o inimigo para perto (10 mana)"],
    lore: "Caçadores orcs: 'você caçou, você cozinha'. Sobrevivem sozinhos por anos.",
    resumo: "Lança GM + Esquiva GM. O Arpão vira seu ataque à distância (puxa magos para perto). Não invista em arco.",
    builds: [
      { nome: "Lança + Esquiva", alvo: [["warfare",2],["spear",2],["dodge",2],["twohanded",2],["endurance",2],["spear",3],["dodge",3],["twohanded",3],["endurance",3],["spear",4],["dodge",4]], attr: "1 Poder, 2 Percepção, 1 Vitalidade", dica: "Espírito até 10 antes de Percepção. O Arpão conta como ataque à distância." },
      { nome: "Lança + Armadura/Escudo", alvo: [["warfare",2],["spear",2],["dodge",2],["twohanded",2],["arcane",2],["medium",2],["spear",3],["dodge",3],["twohanded",3],["spear",4],["dodge",4]], attr: "1 Poder, 2 Percepção, 1 Vitalidade", dica: "Troque Armadura Média por Escudo se preferir." }
    ] },
  shaman: { fixas: ["air","earth"], nome: "Xamã", en: "Shaman", raca: "orc", promo: "Blood Caller", papeis: ["mago","suporte"],
    caps: { G: ["arcane","water","air","earth"], M: ["bow","mace","spear","twohanded","dodge","endurance","focus","mysticism","fire"], E: ["medium","shield"] },
    habPromo: ["Magia de Sangue: recupera 1% de mana a cada 2% de vida perdida"],
    lore: "Médiuns entre o mundo material e o 'Mundo dos Sonhos'; tiram poder do próprio sangue demoníaco.",
    resumo: "Sem Prime (sem Identify) e sem Magia Negra. Só vale como 2º mago ao lado de um Runepriest (Fogo GM, Luz Master, Prime Expert).",
    builds: [
      { nome: "Três escolas GM", alvo: [["water",2],["earth",2],["air",2],["focus",2],["water",3],["earth",3],["air",3],["water",4],["earth",4],["air",4]], attr: "2 Magia, 1 Vitalidade, 1 Espírito", dica: "Só funciona com Runepriest cobrindo Fogo/Luz/Prime." },
      { nome: "Mais resistente", alvo: [["water",2],["earth",2],["air",2],["endurance",2],["focus",2],["water",3],["earth",3],["air",3],["water",4],["earth",4]], attr: "2 Magia, 1 Vitalidade, 1 Espírito", dica: "Ar só até Master, ganha Resistência." }
    ] }
},

skills: {
  sword: { nome: "Espada", en: "Sword", tipo: "arma", efeito: { 2: "+5% chance de crítico", 3: "1º crítico ganha outro golpe", 4: "+3% dano por nível" } },
  axe: { nome: "Machado", en: "Axe", tipo: "arma", efeito: { 2: "+5% chance de crítico", 3: "+50% dano crítico; 1º crítico causa sangramento", 4: "+3% dano por nível" } },
  mace: { nome: "Maça", en: "Mace", tipo: "arma", efeito: { 2: "+5% chance de crítico", 3: "críticos atordoam por 1 turno", 4: "+3% dano por nível" } },
  dagger: { nome: "Adaga", en: "Dagger", tipo: "arma", efeito: { 2: "+1 golpe", 3: "+10% chance de crítico", 4: "+1 golpe" } },
  spear: { nome: "Lança", en: "Spear", tipo: "arma", efeito: { 2: "+2 tentativas de bloqueio", 3: "ignora 50% da armadura", 4: "+3% dano por nível" } },
  bow: { nome: "Arco", en: "Bow", tipo: "arma", efeito: { 2: "alcance 6", 3: "alcance 7", 4: "+1 golpe" } },
  crossbow: { nome: "Besta", en: "Crossbow", tipo: "arma", efeito: { 2: "+15% chance de crítico", 3: "+50% dano crítico", 4: "golpe extra nos inimigos atrás do alvo" } },
  dual: { nome: "Duas Armas", en: "Dual Wield", tipo: "combate", efeito: { 2: "+1 bloqueio", 3: "mão secundária escala com Poder/Destino", 4: "+1 golpe da mão secundária" } },
  twohanded: { nome: "Duas Mãos", en: "Two-handed", tipo: "combate", efeito: { 2: "+1 bloqueio", 3: "+0,1% crítico por Destino", 4: "ataques não podem ser bloqueados" } },
  warfare: { nome: "Táticas de Guerra", en: "Warfare", tipo: "combate", efeito: { 1: "Challenge, Shatter", 2: "Skull Crack, Unstoppable Assault", 3: "Intercept, Furious Blow", 4: "Taunt, Flawless Assault" } },
  endurance: { nome: "Resistência", en: "Endurance", tipo: "defesa", efeito: { 2: "+5% vida máx.", 3: "+10% vida máx.", 4: "+15% vida máx." } },
  dodge: { nome: "Esquiva", en: "Dodge", tipo: "defesa", efeito: { 2: "+10 esquiva", 3: "+20 esquiva", 4: "contra-ataque na 1ª esquiva" } },
  shield: { nome: "Escudo", en: "Shield", tipo: "defesa", efeito: { 2: "+2 bloqueios", 3: "contra-ataque no 1º bloqueio", 4: "bloqueia tiros pelo grupo" } },
  medium: { nome: "Armadura Média", en: "Medium Armour", tipo: "defesa", efeito: { 2: "-10% dano crítico físico recebido", 3: "-10% dano crítico físico recebido", 4: "+5 armadura" } },
  heavy: { nome: "Armadura Pesada", en: "Heavy Armour", tipo: "defesa", efeito: { 2: "-15% dano crítico físico recebido", 3: "-15% dano crítico físico recebido", 4: "+10 armadura" } },
  arcane: { nome: "Disciplina Arcana", en: "Arcane Discipline", tipo: "defesa", efeito: { 2: "-15% dano crítico mágico recebido", 3: "-15% dano crítico mágico recebido", 4: "recupera 10% de mana ao resistir" } },
  mysticism: { nome: "Misticismo", en: "Mysticism", tipo: "magia", efeito: { 2: "+5% mana máx.", 3: "+10% mana máx.", 4: "+15% mana máx." } },
  focus: { nome: "Foco Mágico", en: "Magical Focus", tipo: "magia", efeito: { 2: "foco de duas mãos", 3: "dois focos de uma mão", 4: "+30% dano crítico de feitiço, +200% dano corpo a corpo" } },
  fire: { nome: "Magia do Fogo", en: "Fire Magic", tipo: "escola", efeito: { 1: "Fire Ward, Torchlight, Fire Bolt, Danger Sense", 2: "Burning Determination, Inner Fire, Fireball", 3: "Fire Shield, Fire Blast", 4: "Fire Burst" } },
  air: { nome: "Magia do Ar", en: "Air Magic", tipo: "escola", efeito: { 1: "Air Ward, Sparks, Wind Shield, Gust of Wind", 2: "Eagle Eye, Lightning Bolt, Clear Mind", 3: "Chain Lightning, Cyclone", 4: "Thunderstorm" } },
  water: { nome: "Magia da Água", en: "Water Magic", tipo: "escola", efeito: { 1: "Water Ward, Consciousness, Frozen Ground, Ice Bolt", 2: "Ice Prison, Circle of Winter, Water Flows Freely", 3: "Blizzard, Liquid Membrane", 4: "Tsunami" } },
  earth: { nome: "Magia da Terra", en: "Earth Magic", tipo: "escola", efeito: { 1: "Earth Ward, Entangle, Regeneration, Cure Poison", 2: "Poison Spray, Stone Skin, Strength of the Earth", 3: "Poison Cloud, Acid Splash", 4: "Crushing Weight" } },
  light: { nome: "Magia da Luz", en: "Light Magic", tipo: "escola", efeito: { 1: "Light Ward, Light Orb, Celestial Armor, Clairvoyance", 2: "Cleansing Light, Heal, Radiant Weapon", 3: "Resurrection, Heal Party", 4: "Word of Light" } },
  dark: { nome: "Magia Negra", en: "Dark Magic", tipo: "escola", efeito: { 1: "Darkness Ward, Dark Vision, Shadow Cloak, Whispering Shadows", 2: "Purge, Drain Life, Sleep", 3: "Terror, Agony", 4: "Weakness" } },
  prime: { nome: "Magia Primordial", en: "Prime Magic", tipo: "escola", efeito: { 1: "Arcane Ward, Sundering, Time Stasis, Mana Surge", 2: "Dispel Magic, Heroic Destiny, Identify", 3: "Implosion, Spirit Beacon", 4: "Hour of Power" } }
},

// Mestres: [nível, nome, local (chave de 'locais'), detalhe, coordenada]
mestres: {
  sword: [[2,"Enora","Sorpigal","Training Center","22,8"],[2,"Tochiro","Seahaven","Seahaven Dojo","30,23"],[3,"Jon Morgan","Castle Portmeyron","Castle Portmeyron (Ashen Hills)","118,62"],[4,"Lord Haart","Seahaven","Haart's Mansion — termine 'Haart has its Reasons' guardando o segredo dele (ele pode estar na Yon-Chall Forest durante a missão)","12,25"],[4,"Carla (Espadachim Pirata)","Menthil Coast","Se revelar o segredo do Haart; derrote-a em duelo","16,55"]],
  axe: [[2,"Enora","Sorpigal","Training Center","22,8"],[2,"Brogan","Karthal Slums","Black Guard Training Center","27,16"],[3,"Inamoca","The Crag","The Crag Training Center","13,3"],[4,"Drengi","Navea Plains","Casa do Drengi, entre Seahaven e a Elemental Forge","68,59"]],
  mace: [[2,"Enora","Sorpigal","Training Center","22,8"],[2,"Mabo","The Crag","The Crag Training Center","13,3"],[3,"Bao","Seahaven","Seahaven Naga Bank","23,26"],[4,"Tao","The Crag","Tao's House","30,1"]],
  dagger: [[2,"Oscar","Sorpigal","The Goblin Watchtower (estalagem)","16,14"],[2,"Mabo","The Crag","The Crag Training Center","13,3"],[3,"Largo","The Crag","Largo's Second-Hand Weapons","7,4"],[4,"Yeshtar","Tomb of a Thousand Terrors","Nível 5 — ele tira Espírito: só aceite quando estiver pronto e já promovido","9,11"]],
  spear: [[2,"Tristan","Seahaven","Town Garrison","17,5"],[2,"Guaora","The Crag","The Crag Training Center","13,3"],[3,"Eldgrim","Seahaven","Eldgrim's House","27,2"],[4,"Iason","Karthal Harbour","Praetorian Garrison","21,14"]],
  bow: [[2,"Aldin","Sorpigal","Training Center","22,8"],[2,"Mabo","The Crag","The Crag Training Center","13,3"],[3,"John","Karthal Harbour","The Deathmatch","21,16"],[4,"Yumiko","Desolate Wilds","Missão: derrote Iemanja, a Rainha Sereia, e recupere o arco dela","23,15"]],
  crossbow: [[2,"Aldin","Sorpigal","Training Center","22,8"],[2,"Lowell","Karthal Slums","Black Guard Training Center","27,16"],[3,"Torsten","Seahaven","Runes and Crafts","19,23"],[4,"Arnod 'Blackbear'","Vantyr Range","Missão: ache e acerte os 5 alvos escondidos no refúgio dele","133,73"]],
  dual: [[2,"Tochiro","Seahaven","Seahaven Dojo","30,23"],[2,"Tamina","Karthal Slums","Karthal Slums","6,2"],[3,"Hamato","Tirya Bay","Lighthouse, nível 1","110,18"],[4,"Changbo","Vantyr Range","Vantyr Range","112,87"]],
  twohanded: [[2,"Chao","Seahaven","Seahaven Naga Bank","23,26"],[2,"Inamoca","The Crag","The Crag Training Center","13,3"],[3,"Arsene","Seahaven","Town Garrison","17,5"],[4,"Yaksha","Desolate Wilds","A leste de The Crag","33,37"]],
  warfare: [[2,"Caldwell","Sorpigal","Caldwell's Weapons","14,19"],[2,"Brogan","Karthal Slums","Black Guard Training Center","27,16"],[3,"Zakaral","Karthal Slums","Taverna (Café de la Licorne)","17,23"],[4,"Sandor (Senhor da Guerra)","Desolate Wilds","Missão: derrote as tropas orcs dele","43,15"]],
  endurance: [[2,"Bear","Seahaven","Bear's House","7,4"],[2,"Guaora","The Crag","The Crag Training Center","13,3"],[3,"Maximus","Sorpigal","Sorpigal Town Garrison","19,21"],[4,"Atlas","Dubra Scrubland","Dubra Scrubland","83,18"]],
  dodge: [[2,"Bear","Seahaven","Bear's House","7,4"],[2,"Ladrão Blackfang","Karthal Slums","Blackfang Hideout","3,23"],[3,"Every","The Crag","Everyman's Armours","25,5"],[4,"Wysthal","Wyslin Jungle","Fale com ela 3x: Dubra Scrubland (91,38) → Yon-Chall Forest (79,87) → Wyslin Jungle (15,68)","15,68"]],
  shield: [[2,"Tristan","Seahaven","Town Garrison","17,5"],[2,"Inamoca","The Crag","The Crag Training Center","13,3"],[3,"Gwendal","Castle Portmeyron","Castle Portmeyron (Ashen Hills)","118,62"],[4,"Lord Kilburn","Yon-Chall Forest","Observatório","60,66"]],
  medium: [[2,"Tristan","Seahaven","Town Garrison","17,5"],[2,"Tochiro","Seahaven","Seahaven Dojo","30,23"],[3,"Gregor","Seahaven","Gregor's Armours","31,4"],[4,"Tamotsu","Karthal Sewers","Esgotos de Karthal (sob as Slums)","1,5"]],
  heavy: [[2,"Thurmond","Sorpigal","Fine Dwarven Armours","18,26"],[2,"Every","The Crag","Everyman's Armours","25,5"],[3,"Lihua","Karthal Harbour","Elegant Armours","7,26"],[4,"Sorli","Lost City","Lost City, nível 4","20,11"]],
  arcane: [[2,"Faris","Sorpigal","Arcane Library (Faris' Repository)","8,3"],[2,"Yayoi","Seahaven","Seahaven Dojo","30,23"],[3,"Yahima","The Crag","House of Mojo","21,20"],[4,"Mizuki","Desolate Wilds","Vá CEDO (precisa andar na água): espere 1 dia, depois 1 semana, depois 1 mês","20,33"]],
  mysticism: [[2,"Yayoi","Seahaven","Seahaven Dojo","30,23"],[2,"Lowell","Karthal Slums","Black Guard Training Center","27,16"],[3,"Ajit","Karthal Slums","Blackfang Hideout","3,23"],[4,"Falagar","The Crag","Big House — depois da missão 'Liberation' (ou rapidamente na cadeia ao libertá-lo)","31,17"]],
  focus: [[2,"Johara","Sorpigal","Johara's Charms and Talismans","8,22"],[2,"Guaora","The Crag","The Crag Training Center","13,3"],[3,"Luce","Seahaven","Church Library","20,20"],[4,"Berenice","Elemental Forge","Sala secreta no 2º andar — precisa de Whispering Shadows (Magia Negra)","3,17"]],
  fire: [[2,"Shihab","Ashen Hills","Mercador itinerante (carroça) em frente ao Castle Portmeyron","119,55"],[2,"Grimbold","Karthal Slums","Black Guard Training Center","27,16"],[3,"Geilir","Seahaven","Geilir's House","24,6"],[3,"Sayid","Karthal Slums","Sayid's House","7,26"],[4,"Erika","Minho Marshes","Casa no pântano a leste da Torre de Kilburn","43,64"]],
  air: [[2,"Aldin","Sorpigal","Training Center","22,8"],[2,"Shizuka","Seahaven","Seahaven Dojo","30,23"],[3,"Guaora","The Crag","The Crag Training Center","13,3"],[4,"Shiva","Wyslin Jungle","Numa tenda","25,76"]],
  water: [[2,"Shizuka","Seahaven","Seahaven Dojo","30,23"],[2,"Ryu","Karthal Harbour","The Lock Kit","19,6"],[3,"Ciele","The Crag","The Crag Fort","14,29"],[4,"Kei","The Crag","Docas — Missão: ande 100 passos sobre as águas de Shalassa","17,13"]],
  earth: [[2,"Shihab","Ashen Hills","Mercador itinerante (carroça) em frente ao Castle Portmeyron","119,55"],[2,"Grimbold","Karthal Slums","Black Guard Training Center","27,16"],[3,"Bojekio","The Crag","Healing Lodge","25,28"],[4,"Caranthir","Yon-Chall Forest","Perto da Torre de Kilburn","68,72"]],
  light: [[2,"Lisandre","Sorpigal","Chapel of Elrath","10,12"],[2,"Lowell","Karthal Slums","Black Guard Training Center","27,16"],[3,"Umberto","Seahaven","Church of Elrath","17,20"],[4,"Orna","Navea Delta","Capela da Orna, a oeste de Karthal","66,27"]],
  dark: [[2,"Selena","Seahaven","The Moon Doe","13,13"],[2,"Grimbold","Karthal Slums","Black Guard Training Center","27,16"],[3,"Ahlam","Karthal Slums","Arcane Library","2,9"],[3,"Eruina","Tomb of a Thousand Terrors","Nível 5","9,11"],[4,"Luna","Halloth Grove","Ela tira Vitalidade: só aceite quando estiver pronto e já promovido","41,40"]],
  prime: [[2,"Shihab","Ashen Hills","Mercador itinerante (carroça) em frente ao Castle Portmeyron","119,55"],[2,"Shizuka","Seahaven","Seahaven Dojo","30,23"],[3,"Hypatia","Karthal Harbour","Great Library of Karthal","17,29"],[3,"Kastore","Tomb of a Thousand Terrors","Nível 5","9,11"],[4,"Nur","Tower of Enigma","3º andar (Navea Delta)","10,10"]]
},

// Habilidades-chave que o guia considera essenciais para o grupo
chaves: [
  { id: "identify", nome: "Identify", skill: "prime", rank: 2, peso: 10, txt: "Identificar itens sem pagar. Suba Prime Expert no nível 3.", semIsso: "Contrate o Karim (Avaliador) em Karthal Harbour — mas ele só aparece no meio do jogo." },
  { id: "membrane", nome: "Liquid Membrane", skill: "water", rank: 3, peso: 12, txt: "Reduz todo dano recebido, inclusive magia. Um dos 2 melhores buffs do jogo.", semIsso: "Difícil no Warrior. Compense com Celestial Armor e Stone Skin." },
  { id: "celestial", nome: "Celestial Armor", skill: "light", rank: 1, peso: 10, txt: "Absorve dano do grupo por 3+ turnos. Use ao ser emboscado.", semIsso: "Sem proteção contra dano em área." },
  { id: "burning", nome: "Burning Determination", skill: "fire", rank: 2, peso: 10, txt: "Imunidade a paralisia, sono e atordoamento. Não precisa de Magia alta.", semIsso: "Leve muitas poções de cura de status." },
  { id: "resurrect", nome: "Resurrection / Heal Party", skill: "light", rank: 3, peso: 10, txt: "Ressuscitar e curar o grupo todo.", semIsso: "Contrate Alesia (Curandeira) na Church of Elrath, em Seahaven: revive 1x/dia." },
  { id: "stoneskin", nome: "Stone Skin", skill: "earth", rank: 2, peso: 8, txt: "Aumenta a armadura do grupo.", semIsso: "Mais dano físico recebido." },
  { id: "regen", nome: "Regeneration", skill: "earth", rank: 1, peso: 6, txt: "Cura imediata + por turno. Usada mais que a Luz.", semIsso: "Dependência de poções." },
  { id: "poison", nome: "Poison Cloud / Acid Splash", skill: "earth", rank: 3, peso: 6, txt: "Puxa magos/arqueiros para o corpo a corpo; Acid Splash derruba chefes.", semIsso: "Magos inimigos à distância vão incomodar." },
  { id: "shatter", nome: "Shatter", skill: "warfare", rank: 1, peso: 4, txt: "Reduz armadura do alvo por 5 de mana. 1 ponto em Warfare já vale.", semIsso: "" },
  { id: "unstoppable", nome: "Unstoppable Assault", skill: "warfare", rank: 2, peso: 5, txt: "1º golpe não erra nem é bloqueado.", semIsso: "" },
  { id: "flawless", nome: "Flawless Assault", skill: "warfare", rank: 4, peso: 6, txt: "Crítico garantido e o alvo não bloqueia até o fim do turno — os outros batem livre.", semIsso: "" },
  { id: "sleep", nome: "Sleep", skill: "dark", rank: 2, peso: 4, txt: "Tira um inimigo de combate até levar dano. Ótimo no começo.", semIsso: "" },
  { id: "agony", nome: "Agony", skill: "dark", rank: 3, peso: 6, txt: "Mata-chefe: dano extra a cada golpe recebido. Brilha com duas adagas.", semIsso: "" },
  { id: "whisper", nome: "Whispering Shadows", skill: "dark", rank: 1, peso: 4, txt: "Revela segredos. Necessário para o GM de Foco Mágico.", semIsso: "Contrate o Spike (Cão) na Yon-Chall Forest para achar portas secretas." },
  { id: "hour", nome: "Hour of Power", skill: "prime", rank: 4, peso: 4, txt: "Poder, Magia, Percepção e Destino para todos por 12+ turnos.", semIsso: "" },
  { id: "clearmind", nome: "Clear Mind", skill: "air", rank: 2, peso: 3, txt: "Cura o status Feebleminded.", semIsso: "Use Dispel Magic (Prime Expert) — mas ele tira os buffs." }
],

papeisNome: { tank: "Tanque", fisico: "Dano físico", distancia: "Distância", mago: "Mago", suporte: "Suporte", cura: "Cura" },

grupos: [
  { nome: "Duas Armas + Agony", classes: ["crusader","bladedancer","ranger","freemage"], contratados: "Zhin, Edwin/Haji", txt: "Bater muitas vezes com duas adagas, cada golpe ativando o Agony do Mago Livre. Cruzado dá Celestial Armor, Patrulheiro dá Stone Skin. Vence o Warrior com folga." },
  { nome: "Equilibrado", classes: ["defender","barbarian","bladedancer","druid"], contratados: "Spike, Edwin/Haji", txt: "Sem depender do Agony. Bárbaro bate forte uma vez; Flawless Assault do Defensor garante o golpe. O Druida segura os buffs (planeje antes dos chefes)." },
  { nome: "Híbrido à distância", classes: ["scout","ranger","runepriest","freemage"], contratados: "Zhin, Edwin/Haji", txt: "Besta/arco/feitiços antes do inimigo chegar; Machado GM e Adaga GM quando chegar. Sem tanque: proteja o Runepriest. Os dois magos devem fazer Foco Expert até o nível 5-6." },
  { nome: "Grupo do Walkthrough", classes: ["bladedancer","runepriest","freemage","crusader"], contratados: "Edwin", txt: "O grupo favorito do autor do walkthrough: Dançarino (Espada/Duas Armas/Esquiva GM), Runepriest (Fogo/Foco/Terra GM), Mago Livre (Negra/Ar/Prime/Água) e Cruzado (Luz/Espada)." },
  { nome: "Orcs + Magos", classes: ["hunter","barbarian","runepriest","freemage"], builds: [0,0,0,1], contratados: "Edwin/Haji, Spike", txt: "Dois orcs na frente (Feroz: +20 de dano crítico; Indomável: 20% de chance de ignorar status) e a dupla de magos recomendada atrás. O Runepriest cuida de Fogo, Terra e Luz (cura e ressurreição); o Mago Livre de Prime, Água e Sleep. O Caçador puxa magos inimigos com o Arpão; o Bárbaro bate forte com lança de duas mãos." },
  { nome: "Totalmente à distância", classes: ["ranger","ranger","scout","druid"], contratados: "Edwin", txt: "Sugestão do guia do von_Muir: 2 Patrulheiros, 1 Batedor e 1 Druida utilitário. Sobram pontos para Resistência, Esquiva e Disciplina Arcana." }
],

dicas: [
  "Contrate o Edwin (Erudito) no Astronomer's Lab de Seahaven assim que chegar e mantenha o máximo possível: mais experiência = mais pontos de skill.",
  "Não dá para refazer o personagem (respec). Não espalhe pontos: foque no que a build usa.",
  "Todos devem começar com 1 ponto em Besta ou Arco — tiros grátis contra inimigos corpo a corpo.",
  "Expert de Adaga, Armadura Média, Duas Armas e Duas Mãos só a partir de Seahaven.",
  "Master: Duas Armas em Seahaven; Adaga em The Crag; Fogo/Luz em Seahaven; Ar/Água/Terra em The Crag; Negra/Prime em Karthal.",
  "Chegada aproximada: Seahaven ~nível 12, The Crag ~14+, Karthal ~19+. Grão-Mestre só depois da promoção.",
  "Fique de olho no sufixo 'of Relentlessness' nas armas: batem duas vezes.",
  "Quem usa Warfare: tem mana para usar Shatter/Unstoppable Assault sempre?"
],

// Contratados por ato (máximo 2). "se": "sempre" ou "falta:<id da habilidade-chave>" — entra só se o grupo não tiver aquilo numa build.
atos: [
  { ato: "Ato I", quando: "De Sorpigal até salvar o Governador no Castle Portmeyron", cand: [
    { h: "Kengi", funcao: "Cozinheiro", onde: "Sorpigal, Goblin Watchtower", se: "sempre", por: "Todo descanso deixa o grupo 'bem descansado', com bônus nos atributos." },
    { h: "Rosalie", funcao: "Mestre do Saber", onde: "Sorpigal, Chapel of Elrath", se: "sempre", por: "Antecipa armadilhas, segredos e inimigos. Ela entra no grupo em 'The Highwaymen' e acha a porta secreta do Den of Thieves." },
    { h: "Aiolos", funcao: "Batedor", onde: "Sorpigal, ao lado da estalagem", se: "sempre", por: "Reserva: inimigos percebem você mais tarde." } ] },
  { ato: "Ato II", quando: "Seahaven, The Crag e a península, até derrotar Montbard", cand: [
    { h: "Edwin", funcao: "Erudito", onde: "Seahaven, Astronomer's Lab", se: "sempre", por: "+10% de experiência = mais pontos de skill. Contrate ao chegar em Seahaven e ADIE a missão 'Receding Horizons': ele sai do grupo quando vocês acham a torre." },
    { h: "Alesia", funcao: "Curandeira", onde: "Seahaven, Church of Elrath", se: "falta:resurrect", por: "Seu grupo não tem Ressurreição: ela revive e restaura vida e mana do grupo 1x por dia, de graça." },
    { h: "Karim", funcao: "Avaliador", onde: "Karthal Harbour (só no Ato III)", se: "nunca", por: "" },
    { h: "Zhin", funcao: "Caçadora de Tesouros", onde: "The Crag, Zhin's House", se: "sempre", por: "Mais ouro e mais itens encantados. O ouro paga os treinos de Master e Grão-Mestre (alguns custam 5000)." } ] },
  { ato: "Ato III", quando: "Karthal, até entrar na Tumba dos Mil Terrores", cand: [
    { h: "Edwin ou Haji", funcao: "Erudito", onde: "Seahaven / Karthal Slums, Arcane Library", se: "sempre", por: "Mantenha o Edwin. Se ele já saiu (Receding Horizons concluída), o Haji dá o mesmo bônus de experiência." },
    { h: "Alesia", funcao: "Curandeira", onde: "Seahaven, Church of Elrath", se: "falta:resurrect", por: "Seu grupo não tem Ressurreição: revive e restaura o grupo 1x por dia." },
    { h: "Karim", funcao: "Avaliador", onde: "Karthal Harbour, casa do Karim (26,17)", se: "falta:identify", por: "Seu grupo não tem Identify: ele identifica itens encantados." },
    { h: "Zhin", funcao: "Caçadora de Tesouros", onde: "The Crag, Zhin's House", se: "sempre", por: "Continua valendo: mais ouro e itens encantados para os treinos de Grão-Mestre." } ] },
  { ato: "Ato IV", quando: "Da Tumba até derrotar Erebos e a Batalha de Karthal", cand: [
    { h: "Edwin ou Haji", funcao: "Erudito", onde: "Seahaven / Karthal Slums", se: "sempre", por: "A experiência ainda vale até o fim: cada nível são mais 3 pontos de skill." },
    { h: "Alesia", funcao: "Curandeira", onde: "Seahaven, Church of Elrath", se: "falta:resurrect", por: "Seu grupo não tem Ressurreição: indispensável nos chefes finais." },
    { h: "Zhin", funcao: "Caçadora de Tesouros", onde: "The Crag, Zhin's House", se: "sempre", por: "Mais ouro e itens para o equipamento final e os últimos treinos." } ] }
],

atributos: { might: "Poder", magic: "Magia", perception: "Percepção", destiny: "Destino", vitality: "Vitalidade", spirit: "Espírito" },

missoesGM: [
  { skill: "arcane", quem: "Mizuki", onde: "Desolate Wilds (20,33)", passos: ["Espere 1 dia", "Espere mais 1 semana", "Espere mais 1 mês"], obs: "Vá assim que puder andar sobre a água." },
  { skill: "crossbow", quem: "Arnod 'Blackbear' Randversson", onde: "Vantyr Range (133,73)", passos: ["Ache e acerte os 5 alvos escondidos no refúgio dele", "Fale com o Arnod"] },
  { skill: "sword", quem: "Carla, a Espadachim Pirata", onde: "Menthil Coast (16,55)", passos: ["Derrote a Carla em combate", "Fale com a Carla"], obs: "Alternativa ao Lord Haart, se você revelar o segredo dele ao Inquisidor." },
  { skill: "warfare", quem: "Sandor, o Senhor da Guerra", onde: "Desolate Wilds (43,15)", passos: ["Derrote as tropas orcs do Sandor"] },
  { skill: "bow", quem: "Yumiko", onde: "Desolate Wilds (23,15)", passos: ["Derrote Iemanja, a Rainha Sereia", "Recupere o arco da Yumiko", "Volte à Yumiko"] },
  { skill: "water", quem: "Kei", onde: "The Crag (docas)", passos: ["Ande 100 passos sobre a água"] },
  { skill: "dodge", quem: "Wysthal", onde: "Dubra Scrubland → Yon-Chall → Wyslin Jungle", passos: ["Fale com ela em Dubra Scrubland (91,38)", "Depois na Yon-Chall Forest (79,87)", "Por fim na Wyslin Jungle (15,68)"] },
  { skill: "sword", quem: "Lord Haart", onde: "Seahaven, Haart's Mansion (12,25)", passos: ["Termine 'Haart has its Reasons'", "Guarde o segredo dele"] },
  { skill: "dagger", quem: "Yeshtar", onde: "Tomb of a Thousand Terrors, nível 5", passos: ["Ele cobra Espírito — aceite só no fim, já promovido"] },
  { skill: "dark", quem: "Luna", onde: "Halloth Grove (41,40)", passos: ["Ela cobra Vitalidade — aceite só no fim, já promovido"] },
  { skill: "focus", quem: "Berenice", onde: "Elemental Forge, sala secreta do 2º andar", passos: ["Use Whispering Shadows para achar a sala"] },
  { skill: "mysticism", quem: "Falagar", onde: "The Crag, Big House", passos: ["Complete 'Liberation' (ou treine na cadeia logo ao libertá-lo)"] }
],

promocoes: [
  { classe: "freemage", quem: "Zouleika", passos: ["Resolva os enigmas da Tower of Enigma", "Ache os pergaminhos perdidos do Kaamla Asiya", "Leve-os à Zouleika"] },
  { classe: "bladedancer", quem: "Gathalel", passos: ["Ache o Bosque Sagrado de Halloth", "Pegue a pedra Talasyl (Coração da Floresta)", "Volte ao Gathalel"] },
  { classe: "shaman", quem: "Airini", passos: ["Ache a Owl Cave (ao norte de The Crag)", "Descanse dentro da caverna", "Ache e derrote seu lado Demônio no sonho"] },
  { classe: "druid", quem: "Tieru", passos: ["Ache o bruxo Malik (que se chama 'Sayid')", "Recupere o livro Gorada Rael", "Leve o livro ao Tieru"] },
  { classe: "hunter", quem: "Ulagan", passos: ["Entre na cabana do Mayneri", "Ache o pingente", "Não seja visto nem pego", "Entregue ao Ulagan"] },
  { classe: "crusader", quem: "Jon Morgan", passos: ["Investigue as Ruínas Amaldiçoadas (sul do Castle Portmeyron)", "Ache pistas da relíquia sumida", "Ache o Disco de Pedra", "Devolva o disco ao Fantasma nas ruínas"] },
  { classe: "runepriest", quem: "Ingvar", passos: ["Entre na fortaleza anã amaldiçoada de Sudgerd", "Acenda o Fogo Sagrado de Arkath"] },
  { classe: "scout", quem: "Geisli", passos: ["Fale com o Geisli", "Escolte-o até Seahaven"] },
  { classe: "defender", quem: "Hedwig", passos: ["Ache a caravana perdida na Vantyr Range", "Siga o rastro de destroços", "Entre na caverna dos Ciclopes", "Derrote Davros", "Volte à Hedwig"] },
  { classe: "ranger", quem: "Monshan", passos: ["Ache o acampamento dos caçadores ilegais", "Elimine os caçadores", "Liberte os animais", "Volte ao Monshan"] },
  { classe: "barbarian", quem: "Xamã Cego", passos: ["Derrote as tropas do Sandor", "Fale com o Sandor", "Ache o Ninho de Pao Kai", "Ache e mate um Pao Kai"] },
  { classe: "mercenary", quem: "Myranda", passos: ["Ache o Templo de Ylath (montanhas da Menthil Coast)", "Faça o juramento diante da estátua de Ylath", "Volte à Myranda em Seahaven"] }
],

contratados: [
  ["Apotecário","Nahla","Minho Marshes (36,64)","Vende poções."],
  ["Avaliador","Karim","Karthal Harbour, casa do Karim","Identifica itens encantados de graça."],
  ["Guarda-costas","Vilma / Maximus","Vantyr Range (111,80) / Sorpigal Town Garrison","Tenta bloquear o 1º ataque ao grupo por turno."],
  ["Cozinheiro","Kengi / Geisli","Sorpigal, Goblin Watchtower / Vantyr Range (116,99)","Descanso melhor."],
  ["Médico","Kaspar","The Crag Fort","Remove condições por ouro."],
  ["Comerciante","Huang","Desolate Wilds (52,27)","Compra qualquer item."],
  ["Curandeira","Alesia","Seahaven, Church of Elrath","Revive 1 morto e restaura vida/mana do grupo 1x/dia, de graça."],
  ["Cão","Spike","Yon-Chall Forest (59,72)","Revela portas e alavancas secretas."],
  ["Mestre do Saber","Rosalie","Sorpigal, Chapel of Elrath","Antecipa armadilhas, segredos e inimigos."],
  ["Mago","Sana / Falagar","Seahaven / The Crag, Big House","Lança feitiços defensivos 1x/dia (Burning Determination, Wind Shield, Stone Skin, Hour of Power, Arcane Ward)."],
  ["Negociador","Romuald","Seahaven, The Moon Doe","Desconto nas compras."],
  ["Cavalo de Carga","Aonbarr","Sorpigal, The Horse Haven","Dobra o espaço do inventário."],
  ["Erudito","Edwin / Haji","Seahaven, Astronomer's Lab / Karthal Slums","Mais experiência por inimigo. Prioridade!"],
  ["Batedor","Aiolos / Dunstan","Sorpigal","Inimigos percebem você mais tarde; mais alcance no minimapa."],
  ["Funileiro","Bart Brimstone","The Crag, Toothrot Tavern","Conserta armas e armaduras de graça."],
  ["Desarmador","Bones","The Crag, Everyman's Armours","Revela e ajuda a desarmar armadilhas."],
  ["Caçador de Tesouros","Crag Hack / Zhin","The Crag Fort / Zhin's House","Mais itens encantados e mais ouro."],
  ["Provedor","Huarea","Navea Plains (90,72)","Descansar 1x/dia sem gastar suprimentos."]
],

enigmas: [
  ["Geral", "O que o homem ama mais que a vida, odeia mais que a morte… e todos levam ao túmulo?", "NOTHING"],
  ["Geral", "Habito o coração dos homens, governo no escuro e recuo da luz.", "FEAR"],
  ["Geral", "Não ando, nado nem voo, mas vago; derramo lágrimas sem chorar.", "CLOUD"],
  ["Geral", "Conhecida por jovens e velhos… assombro cada passo seu.", "DEATH"],
  ["Geral", "Tenho cabeça e cauda, mas não tenho corpo.", "COIN"],
  ["Geral", "Tão simples que só aponto, mas guio homens pelo mundo.", "COMPASS"],
  ["Geral", "Que três letras fazem de um menino um homem?", "AGE"],
  ["Geral", "Corre mais suave que rima, adora cair mas não sobe.", "WATER"],
  ["Geral", "O que é sempre tarde demais?", "REGRET"],
  ["Geral", "Tem chapéu sem cabeça, pé sem sapato.", "MUSHROOM"],
  ["Geral", "Quanto mais cresce, menos se vê.", "DARKNESS"],
  ["Geral", "Redonda às vezes, brilhante; quando some chamam de nova.", "MOON"],
  ["Geral", "Pouco para um, certo para dois, demais para três.", "SECRET"],
  ["Geral", "História escrita, apagada e reescrita no pergaminho.", "PALIMPSEST"],
  ["Altar do Sigilo Solar", "Invoque o nome certo (nave angelical).", "MICHAEL"],
  ["Flauta", "Sequência de notas.", "C, D#, F, G"],
  ["Erebos", "Um círculo é traçado, onde nasce a sombra. Qual o nome?", "EREBOS"],
  ["Código", "Digite o código.", "0451"],
  ["Tumba dos Mil Terrores", "Tantos Terrores enterrados nesta Tumba.", "THOUSAND"]
],

kilburn: [
  ["Baía de Sorpigal-by-the-Sea", "TIRYA BAY"], ["Rio de Karthal", "NAVEA RIVER"], ["Lago no centro da Península", "EYE"],
  ["Costa rochosa a oeste", "MENTHIL"], ["Mar ao norte", "IRISUS"], ["Nome antigo da península", "MALYN"],
  ["Floresta pequena a leste de Karthal", "SHADOW WOODS"], ["'Canções do Vento' em élfico", "WYSLIN"]
],

santuarios: [
  ["Asha", "ASHDA"], ["Malassa", "MALDA"], ["Elrath", "ELDA"], ["Arkath", "ARDA"], ["Sylanna", "SYLADA"], ["Shalassa", "SHALDA"], ["Ylath", "YLDA"]
],

missoes: [
  ["Principal", "Ashes to Ashes", "Início", "Levar as cinzas do Owen à capela em Karthal. Termina com a história principal."],
  ["Principal", "Looking for Work", "Dunstan", "Procurar trabalho e falar com Maximus na guarnição de Sorpigal."],
  ["Principal", "Darkness in the Lighthouse", "Maximus", "Eliminar Mamushi e restaurar a luz do Farol ao sul de Sorpigal."],
  ["Principal", "Spiders in the Well", "Maximus", "Descer ao poço de Sorpigal e matar a Rainha Aranha."],
  ["Principal", "The Rocky Road to Portmeyron", "Maximus", "Ir ao Castle Portmeyron e encontrar o Governador."],
  ["Principal", "Morgan's Eyes and Ears", "Jon Morgan", "Descobrir quem lidera os bandidos."],
  ["Principal", "The Search for Kilburn", "Jon Morgan", "Achar o Observatório a oeste de Seahaven e mostrar a carta ao Kilburn."],
  ["Principal", "The Hunt for Montbard", "Jon Morgan", "Achar a caverna na Yon-Chall Forest e derrotar Montbard."],
  ["Principal", "Pirate Truce", "Crag Hack", "Levar a carta ao Rei Pirata em The Crag e negociar a trégua."],
  ["Principal", "Elemental Disturbance", "Jon Morgan", "Elemental Forge: achar o Fragmento da Terra e restaurar o Altar de Sylanna."],
  ["Principal", "The Curse", "Ciele", "Achar Kaspar em Karthal e os ingredientes (bagas, mercúrio, enxofre, cogumelo élfico, coração de aranha de cristal)."],
  ["Principal", "Morgan's Informant", "Jon Morgan", "Entrar em Karthal pelos esgotos, encontrar Zouleika e chegar à mansão do Falagar."],
  ["Principal", "The Great Escape", "Hamza", "Plano para libertar o Falagar (Sewer Key + Partners in Crime)."],
  ["Principal", "Sewer Key", "Hamza", "Obter a chave dos esgotos com o capitão Theron."],
  ["Principal", "Partners in Crime", "Ajit", "Recuperar o baú do Blackfang na Skull Rock (navio Sun Hind)."],
  ["Principal", "Liberation", "Jon Morgan", "Invadir o QG da Guarda Negra, libertar o Falagar e fugir pelos esgotos."],
  ["Principal", "Dunstan", "Jon Morgan", "Descobrir quem é o Dunstan e achar a Shiva."],
  ["Principal", "Descent into Terror", "—", "Achar a Tumba dos Mil Terrores."],
  ["Principal", "Out of the Darkness", "Eruina", "Escapar da Tumba dos Mil Terrores."],
  ["Principal", "Memory Lane", "Yeshtar", "Entrar nas memórias do Dunstan."],
  ["Principal", "The Battle of Karthal", "Crag Hack", "Batalha final: Dragão Negro, Salvin, resgatar Ann, derrotar Markus Wolf."],
  ["Principal", "Master of Assassins", "—", "Achar e matar Erebos nas ruínas de Ker-Thal."],
  ["Principal", "Unfinished Business", "—", "Derrotar a Guarda Negra no Western District (Slums)."],
  ["Secundária", "Flowers for Fallen Heroes", "Orlene", "Pôr flores no Santuário dos Heróis Caídos (entre Sorpigal e o castelo)."],
  ["Secundária", "Smuggler's Cove", "Zale", "Achar o cofre na enseada secreta sob Sorpigal."],
  ["Secundária", "The Highwaymen", "Rosalie", "Ir ao Den of Thieves, eliminar o líder e pegar o livro misterioso."],
  ["Secundária", "Lost Lambs", "Eileen", "Achar Luke, Ripley e Kirk."],
  ["Secundária", "The Last Wish", "Rosalie", "Achar a filha perdida do Montbard."],
  ["Secundária", "Haart has its Reasons", "Heame", "Espionar Lord Haart e decidir o que contar (define o GM de Espada)."],
  ["Secundária", "Fallen Star", "Irnel", "Trazer Starsilver do meteoro (Desolate Wilds); 1 semana depois, a Starsilver Blade."],
  ["Secundária", "The Forbidden Saga", "Umberto", "Achar os 9 volumes da saga proibida."],
  ["Secundária", "Forge of Heroes", "Gralkor", "Devolver os Fragmentos de Água, Ar, Luz, Fogo e Trevas à Elemental Forge."],
  ["Secundária", "The Naga Tea", "Hamato", "Juntar os 5 chás naga (Urago, Heijin, Ohlae, Higan, Akari) para o Meleager."],
  ["Secundária", "Sword of the Bounty Hunter", "Hamato", "Recuperar a espada San Tenga Mugen do Culto do Naufrágio."],
  ["Secundária", "Jassad's Bestiary", "Jassad", "Registrar 10 a 50 criaturas no bestiário."],
  ["Secundária", "Peninsula Incognita", "Lord Kilburn", "Responder as perguntas de geografia (veja Extras)."],
  ["Secundária", "Receding Horizons", "Edwin", "Escoltar o Edwin até a torre nas Menthil Mountains."],
  ["Secundária", "The Cult of Meow", "Tamina", "Derrotar Kilrah e resgatar Farah."],
  ["Secundária", "The Curse of Volos", "Andarilho fantasma", "Entregar o pingente nas ruínas de Volos e derrotar Melanthe."],
  ["Secundária", "In Limbo", "Daze", "Eliminar todos os Ubimancers."],
  ["Secundária", "The Secret of the Obelisks", "—", "Achar as pistas de todos os obeliscos até o tesouro."]
]
};
