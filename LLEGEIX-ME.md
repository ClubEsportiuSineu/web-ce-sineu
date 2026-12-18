# Web CE Sineu · v3

Obriu `index.html` amb el navegador. Cal tenir tota la carpeta (dades, img, video).

## Què s'actualitza sol
`dades/partits-ffib.js` es genera amb `node eines/actualitza-partits.mjs`, que llegeix
el buscador públic de partits de la FFIB (club 1025, CE Sineu) per a tots els equips:
calendari, horaris, camps i resultats. Ningú l'ha d'editar a mà.
- Execució setmanal: revisa de 3 setmanes enrere a 6 endavant i ho fusiona.
- Temporada sencera: `node eines/actualitza-partits.mjs --temporada`.
- Quan la web estigui a GitHub, `eines/github/actualitza-partits.yml` ho fa sol
  cada dilluns i dijous i publica el canvi.

A més, cada setmana:
- `node eines/actualitza-detalls.mjs` baixa l'acta de cada partit jugat (gols, targetes,
  canvis, alineacions, àrbitre) a `dades/detalls-ffib.js` i els escuts dels rivals a
  `img/escuts/` (`dades/escuts.js`). Noms a tots els equips per decisió del club;
  per llevar-los de la base, editau `EQUIPS_AMB_NOMS` dins l'script.
- `node eines/actualitza-classificacions.mjs` baixa la classificació de cada equip a
  `dades/classificacions-ffib.js`.
Al futbol base, els llistats mostren Victòria / Empat / Derrota; el marcador només surt
dins la fitxa del partit (equips amb `base: true` a `club.js`).

Quan un partit té resultat passa a Resultats i la portada destaca el següent.
Sense hora a la FFIB surt «Horari pendent»; si la FFIB el marca ajornat, «Ajornat».

## Què edita el club: `dades/club.js`
- Correccions puntuals d'un partit (si la FFIB tarda a canviar-lo):
  `correccions: { "765135": { hora: "17:00" } }` (el codi surt a la fitxa del partit).
- Contingut amb `exemple: true` no es mostra a la web.
- Notícies: afegiu un element a `noticies` (slug, tipus, data, titular, entradeta,
  foto, cartell, cos). Enllaç per compartir: `index.html#/actualitat/<slug>`.
- Patrocinadors en tres nivells: `principal: true` (logo gran), sense marca (logo a la
  graella) i `colaborador: true` (només el nom, a la pàgina Patrocinadors). Socis, campanyes, equips,
  plantilles (`plantilla: [{dorsal, nom, posicio}]`), cos tècnic, xarxes i botiga.
- Fotos: dins `img/` (equips 1800 px d'ample, JPG).

## Gestor de continguts
`dades/club.js` correspon a col·leccions (Notícies, Equips, Patrocinadors, Campanyes)
i pàgines úniques (Club, Socis). Es pot portar a Decap CMS (formularis sobre fitxers
en un repositori, publicació a Netlify o GitHub Pages) sense canviar el disseny.

## Equivalències FFIB (confirmades pel club)
1r/2n any de cada categoria de base s'ha assignat així: Sub-13/Sub-11/Sub-9/Sub-7 =
1r any; Primera Regional i Prebenjamí = 2n any. «SINEU F-11 / F-7A / F-7B» = Son Magí.
