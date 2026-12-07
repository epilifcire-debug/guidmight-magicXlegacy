# Guia Might & Magic X Legacy

Guia em português de **Might & Magic X Legacy**, instalável no celular (PWA).

- **Grupo:** monte um grupo de até 4 e veja a nota, os papéis, os bônus de raça e quem cobre cada habilidade-chave (Identify, Liquid Membrane, Celestial Armor, Agony…).
- **Classes:** limites de habilidade (Expert / Master / Grão-Mestre), promoção e builds de cada uma das 12 classes.
- **Evolução:** plano nível a nível — onde pôr os pontos de habilidade (3 por nível), atributos a subir e quando/onde treinar cada rank.
- **Mestres:** todos os treinadores com local e coordenadas.
- **Missões e Extras:** promoções, tarefas dos Grão-Mestres, missões, enigmas, contratados e santuários.

## Rodar
Site estático, sem build e sem variáveis de ambiente (por isso não há `.env`).

```bash
python3 -m http.server 8080   # abre http://localhost:8080
node tests/test-engine.js     # autoteste do motor de grupo/evolução
```

## Publicar
GitHub Pages: Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
A cada nova versão, mude `version` em `data.js` e `VERSAO` em `sw.js` (o app avisa "Nova versão").

## Estrutura
- `data.js` — banco de dados do guia (raças, classes, mestres, missões…)
- `engine.js` — análise do grupo e plano de evolução (sem DOM, testável no Node)
- `index.html` — interface; `404.html`; `sw.js` + `manifest.webmanifest` — PWA

Dados conferidos entre: walkthrough de r.c. bohn (2014), guia de builds da Steam, game-maps.com, gamepressure.com e FAQ de Jake Zahn (v1.5). Em conflito, vale o que 2+ fontes confirmam.

---
[by: efcsys](https://www.efcsys.com)
