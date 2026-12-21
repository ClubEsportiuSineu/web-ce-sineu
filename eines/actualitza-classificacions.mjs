#!/usr/bin/env node
// Baixa la classificació actual de la competició de cada equip del CE Sineu des de la FFIB.
// Ús:  node eines/actualitza-classificacions.mjs
// Llegeix: dades/partits-ffib.js (per saber la competició i el grup de cada equip)
// Escriu:  dades/classificacions-ffib.js

import { writeFile, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TEMPORADA = "22";
const NPCD = "https://www.ffib.es/Fed/NPcd/";
const ARREL = join(dirname(fileURLToPath(import.meta.url)), "..");
const PARTITS = join(ARREL, "dades", "partits-ffib.js");
const SORTIDA = join(ARREL, "dades", "classificacions-ffib.js");

const ENT = { nbsp: " ", quot: '"', amp: "&", lt: "<", gt: ">", ordf: "ª", ordm: "º" };
const ACC = { acute: "́", grave: "̀", uml: "̈", tilde: "̃", cedil: "̧" };
const entitat = (m, n) => {
  if (n[0] === "#") return String.fromCharCode(n[1] === "x" ? parseInt(n.slice(2), 16) : parseInt(n.slice(1)));
  if (ENT[n]) return ENT[n];
  const k = Object.keys(ACC).find(a => n.endsWith(a) && n.length === a.length + 1);
  return k ? (n[0] + ACC[k]).normalize("NFC") : m;
};
const net = s => (s || "").replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, "")
  .replace(/<[^>]+>/g, " ").replace(/&(#?[a-z0-9]+);/gi, entitat).replace(/\s+/g, " ").trim();
const clau = s => net(s).toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();

// ---------- Xarxa ----------
const galetes = new Map();
async function obte(url, salts = 0) {
  const r = await fetch(url, { redirect: "manual", headers: {
    "User-Agent": "Mozilla/5.0 (compatible; web-ce-sineu/1.0; actualitzacio setmanal)",
    "Cookie": [...galetes].map(([k, v]) => `${k}=${v}`).join("; ") } });
  for (const c of r.headers.getSetCookie?.() || []) { const [kv] = c.split(";"); const i = kv.indexOf("="); galetes.set(kv.slice(0, i).trim(), kv.slice(i + 1)); }
  if (r.status >= 300 && r.status < 400 && r.headers.get("location") && salts < 6) return obte(new URL(r.headers.get("location"), url).href, salts + 1);
  // 403/429: la FFIB ens limita. Aturam tot de seguida (sense reintents) per no empitjorar-ho.
  if (r.status === 403 || r.status === 429) { console.error(`FFIB ${r.status}: ens limita, aturam fins a la propera passada`); process.exit(3); }
  if (!r.ok) throw new Error(`FFIB ${r.status} a ${url}`);
  return new TextDecoder("windows-1252").decode(await r.arrayBuffer());
}
let peticions = 0;
async function novaSessio() { galetes.clear(); peticions = 0; await obte("https://www.ffib.es/Fed/"); }
const espera = ms => new Promise(r => setTimeout(r, ms));
// Si la FFIB falla (503, «fetch failed»: passa quan va saturada), es torna a provar amb sessió nova i esperes creixents.
async function demana(url, intent = 0) {
  try { if (peticions >= 6) await novaSessio(); peticions++; const h = await obte(url); await espera(1500); return h; }
  catch (e) { if (intent >= 3) throw e; await espera(10000 * (intent + 1)); try { await novaSessio(); } catch {} return demana(url, intent + 1); }
}

// ---------- Escuts (s'afegeixen als que ja han sortit de les actes) ----------
const clauClub = n => (n || "").toUpperCase().replace(/\s*"[A-Z]"\s*$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
async function desaEscuts(nous) {
  const { mkdir, access } = await import("node:fs/promises");
  const { createHash } = await import("node:crypto");
  const fitxerJS = join(ARREL, "dades", "escuts.js"), dir = join(ARREL, "img", "escuts");
  await mkdir(dir, { recursive: true });
  let mapa = {}; try { const t = await readFile(fitxerJS, "utf8"); mapa = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)); } catch {}
  let afegits = 0;
  for (const [club, url] of Object.entries(nous)) {
    if (mapa[club]) continue;
    const ext = (/\.(png|jpe?g|gif|webp)$/i.exec(url)?.[1] || "jpg").toLowerCase();
    const fitxer = createHash("sha1").update(url).digest("hex").slice(0, 12) + "." + ext;
    try { await access(join(dir, fitxer)); }
    catch {
      try { const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; web-ce-sineu/1.0)" } });
        if (!r.ok) continue; await writeFile(join(dir, fitxer), Buffer.from(await r.arrayBuffer())); await espera(300); }
      catch { continue; }
    }
    mapa[club] = "img/escuts/" + fitxer; afegits++;
  }
  await writeFile(fitxerJS, "// Fitxer generat per eines/actualitza-detalls.mjs i actualitza-classificacions.mjs. Escuts dels clubs (FFIB).\nwindow.ESCUTS = " + JSON.stringify(mapa, null, 0).replace(/,"/g, ',\n"') + ";\n");
  console.log(`Escuts: ${afegits} nous, ${Object.keys(mapa).length} en total`);
}

// ---------- Anàlisi ----------
export function analitzaClassificacio(html) {
  const files = [];
  for (const m of html.matchAll(/<tr>\s*<td[^>]*>[\s\S]*?<\/td>\s*<td[^>]*>\s*(\d+)\s*<\/td>\s*<td[^>]*>\s*<a[^>]*codequipo=(\d+)[^>]*>([\s\S]*?)<\/a>([\s\S]*?)<\/tr>/gi)) {
    const nums = [...m[4].matchAll(/<td[^>]*>\s*(-?\d+)(?:&nbsp;)?\s*<\/td>/gi)].map(x => +x[1]);
    const darrers = [...m[4].matchAll(/<span title=(\w+)/gi)].map(x => x[1][0]).join("");
    let f;
    if (nums.length >= 11) { const [pts, hj, hg, he, hp, aj, ag, ae, ap, gf, gc] = nums; f = { pts, j: hj + aj, g: hg + ag, e: he + ae, p: hp + ap, gf, gc }; }
    else if (nums.length >= 5) { const [pts, j, g, e, p] = nums; f = { pts, j, g, e, p, gf: null, gc: null }; }
    else continue;
    if (files.some(x => x.codi === m[2])) continue;   // la mateixa taula surt en resum i en detall
    files.push({ pos: +m[1], codi: m[2], nom: net(m[3]), ...f, darrers });
  }
  const jm = /Jornada (\d+) \((\d\d)-(\d\d)-(\d{4})\)/.exec(html);
  return { files, jornada: jm ? +jm[1] : null, data: jm ? `${jm[4]}-${jm[3]}-${jm[2]}` : null };
}

async function main() {
  const t = await readFile(PARTITS, "utf8");
  const { partits } = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
  // Competició i grup actuals de cada equip: els del darrer partit jugat (o el primer pendent).
  const perEquip = {};
  for (const p of [...partits].sort((a, b) => a.data.localeCompare(b.data))) {
    if (!p.equip) continue;
    if (p.gols || !perEquip[p.equip]) perEquip[p.equip] = { competicio: p.competicio.replace(/\s+Campo$/i, ""), grup: p.grup };
  }
  for (let i = 0; ; i++) { try { await novaSessio(); break; } catch (e) { if (i >= 3) throw e; await espera(15000 * (i + 1)); } }
  const portada = await demana(`${NPCD}NFG_CmpJornada?cod_primaria=1000110&temporada=${TEMPORADA}`);
  const comps = [...portada.matchAll(/<option value=(\d+)>\s*([^<]+?)\s*<\/option>/gi)].map(m => ({ codi: m[1], nom: clau(m[2]) }));
  let sortida = {}; const escutsNous = {};
  for (let [equip, { competicio, grup }] of Object.entries(perEquip)) {
    try {
      // Algunes files de la FFIB duen competició i grup junts («... GRUPO E Campo»): els separam.
      const tot = clau(competicio).replace(/\s+CAMPO$/, "");
      const comp = comps.filter(c => tot === c.nom || tot.startsWith(c.nom + " ")).sort((x, y) => y.nom.length - x.nom.length)[0];
      if (comp && !grup) grup = tot.slice(comp.nom.length).trim();
      if (!comp) { console.warn(equip, "competició no trobada:", competicio); continue; }
      const exe = await demana(`${NPCD}NFG_CmpJornada_Exec?cod_primaria=1000110&codcompeticion=${comp.codi}&Sch_Codigo_Delegacion=`);
      const arr = (/new Array\(([^)]*)\)/.exec(exe)?.[1] || "").split(",").map(s => s.trim().replace(/^"|"$/g, ""));
      const grups = []; for (let i = 2; i + 1 < arr.length; i += 2) grups.push({ codi: arr[i], nom: clau(arr[i + 1]) });
      const g = grups.find(x => x.nom === clau(grup)) || (grups.length === 1 ? grups[0] : null);
      if (!g) { console.warn(equip, "grup no trobat:", grup, grups.map(x => x.nom)); continue; }
      const url = `${NPCD}NFG_VisClasificacion?cod_primaria=1000110&codtemporada=${TEMPORADA}&codcompeticion=${comp.codi}&codgrupo=${g.codi}`;
      const c = analitzaClassificacio(await demana(url));
      if (!c.files.length) { console.warn(equip, "classificació buida"); continue; }
      // Escuts de tots els equips del grup: surten a les pàgines de jornada (la darrera i la següent).
      // Si encara en falta algun (equips que descansaven), es miren jornades anteriors fins a trobar-los.
      let ja = {}; try { const t = await readFile(join(ARREL, "dades", "escuts.js"), "utf8"); ja = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)); } catch {}
      const falten = () => c.files.some(f => !ja[clauClub(f.nom)] && !escutsNous[clauClub(f.nom)]);
      const jornades = [c.jornada, (c.jornada || 0) + 1]; for (let k = (c.jornada || 1) - 1; k >= 1; k--) jornades.push(k);
      for (const [i, jj] of jornades.entries()) {
        if (i >= 2 && !falten()) break;
        const h = await demana(`${NPCD}NFG_CmpJornada?cod_primaria=1000110&CodCompeticion=${comp.codi}&CodGrupo=${g.codi}&CodTemporada=${TEMPORADA}&CodJornada=${jj}`);
        for (const m of h.matchAll(/<img src="([^"]*\/Fed\/pimg\/Clubes\/[^"]*)"[\s\S]{0,600}?NFG_VisEquipos[^>]*>([^<]+)<\/a>/gi))
          escutsNous[clauClub(net(m[2]))] ??= encodeURI(m[1].replace(/^https?:\/\/[^/]+/, "")).replace(/^/, "https://www.ffib.es");
        for (const m of h.matchAll(/NFG_VisEquipos[^>]*>([^<]+)<\/a>(?:(?!NFG_VisEquipos)[\s\S]){0,300}?escudo_widgetV>\s*<img src="([^"]*\/Fed\/pimg\/Clubes\/[^"]*)"/gi))
          escutsNous[clauClub(net(m[1]))] ??= encodeURI(m[2].replace(/^https?:\/\/[^/]+/, "")).replace(/^/, "https://www.ffib.es");
      }
      sortida[equip] = { competicio, grup, jornada: c.jornada, data: c.data, url, files: c.files.map(({ codi, ...f }) => ({ ...f, nos: /^SINEU\b/.test(f.nom) })) };
      if (process.env.DEBUG) console.log(equip, c.files.length, "equips, jornada", c.jornada);
    } catch (e) { console.warn(equip, e.message); }
  }
  await desaEscuts(escutsNous);
  if (!Object.keys(sortida).length) throw new Error("Cap classificació: no es sobreescriuen les dades.");
  // Els equips que aquesta vegada han fallat (FFIB saturada) conserven la darrera classificació bona.
  try { const t = await readFile(SORTIDA, "utf8"); const vell = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)).equips || {};
    const perduts = Object.keys(vell).filter(k => !sortida[k] && perEquip[k]);
    for (const k of perduts) sortida[k] = vell[k];
    if (perduts.length) console.warn("Es conserven les anteriors de:", perduts.join(", "));
    const ordre = Object.keys(perEquip); const ord = {}; for (const k of ordre) if (sortida[k]) ord[k] = sortida[k]; Object.assign(ord, sortida); sortida = ord;
  } catch {}
  await writeFile(SORTIDA, "// Fitxer generat automàticament per eines/actualitza-classificacions.mjs. No l'editeu a mà.\nwindow.CLASSIFICACIONS_FFIB = "
    + JSON.stringify({ actualitzat: new Date().toISOString(), font: "FFIB · Clasificaciones", equips: sortida }).replace(/},"([a-z-]+)":\{/g, '},\n"$1":{') + ";\n");
  console.log(`OK: ${Object.keys(sortida).length} classificacions -> ${SORTIDA}`);
}

if (process.argv[1] && (await import("node:fs")).realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(e.message); process.exit(1); });
