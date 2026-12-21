#!/usr/bin/env node
// Baixa la fitxa (acta) de cada partit jugat del CE Sineu a la FFIB i en guarda els detalls:
// gols, targetes, canvis, alineacions, cos tècnic i àrbitre.
//
// Ús:  node eines/actualitza-detalls.mjs            (només partits nous o jugats fa poc)
//      node eines/actualitza-detalls.mjs --tots     (torna a baixar totes les actes)
//      node eines/actualitza-detalls.mjs --ids 765116,768740   (només aquests partits)
// Llegeix: dades/partits-ffib.js   Escriu: dades/detalls-ffib.js
//
// PRIVACITAT: només es guarden noms de jugadors i tècnics dels equips de EQUIPS_AMB_NOMS;
// als altres, només el minut, el tipus d'acció i l'equip.

import { writeFile, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Decisió del club (16/12/2026): noms a tots els equips. Per llevar-los de la base, deixau-hi
// només ["primer", "filial", "femeni", "femeni-filial"].
const EQUIPS_AMB_NOMS = ["primer", "filial", "femeni", "femeni-filial", "juvenil", "cadet", "infantil-2", "infantil-1",
  "alevi-infantil-femeni", "alevi-2", "alevi-1", "benjami-2", "benjami-1", "prebenjami-2", "prebenjami-1"];
const ACTA = "https://www.ffib.es/Fed/NPcd/NFG_CmpPartido?cod_primaria=1000110&CodActa=";
const ARREL = join(dirname(fileURLToPath(import.meta.url)), "..");
const PARTITS = join(ARREL, "dades", "partits-ffib.js");
const SORTIDA = join(ARREL, "dades", "detalls-ffib.js");
const tots = process.argv.includes("--tots");
// --pendents: només els partits jugats dels darrers 4 dies que encara no tenen l'acta completa.
const pendents = process.argv.includes("--pendents");
const nomesIds = (process.argv[process.argv.indexOf("--ids") + 1] || "").split(",").filter(x => process.argv.includes("--ids") && x);

// ---------- Text ----------
const ENT = { nbsp: " ", quot: '"', amp: "&", lt: "<", gt: ">", ordf: "ª", ordm: "º", middot: "·" };
const ACC = { acute: "́", grave: "̀", uml: "̈", tilde: "̃", cedil: "̧" };
const entitat = (m, n) => {
  if (n[0] === "#") return String.fromCharCode(n[1] === "x" ? parseInt(n.slice(2), 16) : parseInt(n.slice(1)));
  if (ENT[n]) return ENT[n];
  const k = Object.keys(ACC).find(a => n.endsWith(a) && n.length === a.length + 1);
  return k ? (n[0] + ACC[k]).normalize("NFC") : m;
};
const net = s => (s || "").replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, "")
  .replace(/<[^>]+>/g, " ").replace(/&(#?[a-z0-9]+);/gi, entitat).replace(/\s+/g, " ").trim();
const PETITES = new Set(["de", "del", "la", "las", "los", "el", "i", "y", "da", "di", "van", "von"]);
// «SILVA KHARMICH, ÍKER» -> «Íker Silva Kharmich»
export function nomPropi(s) {
  const [llin, nom] = s.split(",").map(x => (x || "").trim());
  const tc = t => t.toLowerCase().split(/(\s+|-|')/).map((w, i) => PETITES.has(w) && i ? w : w.charAt(0).toUpperCase() + w.slice(1)).join("");
  return [tc(nom || ""), tc(llin)].filter(Boolean).join(" ");
}
const clau = s => net(s).toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
const minut = s => { const m = /\((\d+)'\)/.exec(s); return m ? +m[1] : null; };

// ---------- Anàlisi d'una acta ----------
export function analitzaActa(html) {
  const blocs = html.split(/<div class=number[^>]*>/i).slice(1).map(b => ({ titol: net(b.slice(0, b.indexOf("<"))), html: b }));
  const b = t => blocs.find(x => clau(x.titol) === t);
  const arbitres = b("ARBITROS") ? [...b("ARBITROS").html.split(/<div class=number/i)[0].matchAll(/<h5[\s\S]*?<\/h5>/gi)].map(m => net(m[0])).filter(Boolean)
    .map(t => { const m = /^(Arbitro principal|Arbitro asistente|.*?)\s+([^,]+,.+)$/i.exec(t); return m ? { rol: /principal/i.test(m[1]) ? "Àrbitre" : /asistente/i.test(m[1]) ? "Assistent" : m[1], nom: nomPropi(m[2]) } : null; }).filter(Boolean) : [];
  const equips = blocs.filter(x => /Titulares/.test(x.html)).slice(0, 2).map(x => {
    const seccio = (ini, fi) => { const i = x.html.indexOf(ini); if (i < 0) return ""; const j = fi.map(f => x.html.indexOf(f, i + ini.length)).filter(n => n > 0); return x.html.slice(i, j.length ? Math.min(...j) : undefined); };
    const jugadors = s => [...s.matchAll(/<tr[^>]*>\s*<td[^>]*>\s*(\d+)\s*<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/gi)].map(m => ({ n: +m[1], nom: net(m[2]) }));
    const titulars = jugadors(seccio("Titulares", ["Suplentes", "Cuerpo T", "Sustituciones", "Tarjetas"]));
    const suplents = jugadors(seccio("Suplentes", ["Cuerpo T", "Sustituciones", "Tarjetas"]));
    const tecnics = [...seccio("Cuerpo T", ["Sustituciones", "Tarjetas"]).matchAll(/<h5[\s\S]*?<\/h5>/gi)].map(h => net(h[0]))
      .map(t => /^(.+?)\s*:\s*(.+,.+)$/.exec(t)).filter(Boolean).map(m => ({ rol: m[1].trim(), nom: m[2].trim() }));
    const canvis = [...seccio("Sustituciones", ["Tarjetas"]).matchAll(/<table[\s\S]*?<\/table>/gi)].map(t => {
      const files = [...t[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)].map(r => r[0]);
      const entra = files.find(r => /arrow-left/.test(r)), surt = files.find(r => /arrow-right/.test(r));
      const nomDe = r => r ? net([...r.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)][1]?.[1] || "").replace(/\(\d+'\)\s*/, "") : null;
      return { min: minut(net(surt || entra || "")), entra: nomDe(entra), surt: nomDe(surt) };
    }).filter(c => c.entra || c.surt);
    const targetes = [...seccio("Tarjetas", []).matchAll(/<tr[\s\S]*?<\/tr>/gi)].map(r => {
      const img = /tarj_([a-z_]+)\.gif/i.exec(r[0])?.[1] || "";
      const t = net(r[0]);
      return { min: minut(t), nom: t.replace(/\(\d+'\)\s*/, "").trim(), color: /roj/.test(img) ? (/amar/.test(img) ? "doble" : "vermella") : "groga" };
    }).filter(t => t.nom);
    return { nom: x.titol, titulars, suplents, tecnics, canvis, targetes };
  });
  // Gols: la llista és comuna; l'equip el deduïm de l'alineació (i al revés si és en pròpia porta).
  const gols = b("GOLES") ? [...b("GOLES").html.matchAll(/<tr[\s\S]*?<\/tr>/gi)].map(r => {
    const tipus = /lpenalti/.test(r[0]) ? "penal" : /lgolpp|propia/i.test(r[0]) ? "propia" : "gol";
    const td = [...r[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(m => m[1]);
    const txt = net(td[td.length - 1] || ""); const nom = txt.replace(/\(\d+'\)\s*/, "").trim();
    if (!/\(\d+'\)/.test(txt) && !nom.includes(",")) return null;
    let costat = equips.findIndex(e => [...e.titulars, ...e.suplents].some(j => clau(j.nom) === clau(nom)));
    if (costat >= 0 && tipus === "propia") costat = 1 - costat;
    return { min: minut(txt), nom, tipus, costat: costat < 0 ? null : costat };
  }).filter(Boolean) : [];
  const estadi = /Estadio:<\/strong>[\s\S]*?>([^<]+)<\/a>/i.exec(html)?.[1];
  const escuts = [...html.matchAll(/src=(?:"([^"]*\/Fed\/pimg\/Clubes\/[^"]*)"|([^"\s>]*\/Fed\/pimg\/Clubes\/[^"\s>]*))/gi)]
    .map(m => encodeURI((m[1] || m[2]).replace(/^https?:\/\/[^/]+/, "")).replace(/^/, "https://www.ffib.es"));
  return { arbitres, gols, equips, estadi: estadi ? net(estadi) : null, escuts: escuts.slice(0, 2) };
}

// Deixa l'acta a punt per a la web, sense noms si l'equip és de base.
function prepara(acta, ambNoms) {
  const N = s => ambNoms && s ? nomPropi(s) : null;
  const ev = [];
  acta.gols.forEach(g => ev.push({ min: g.min, tipus: g.tipus, costat: g.costat, nom: N(g.nom) }));
  acta.equips.forEach((e, c) => {
    e.targetes.forEach(t => ev.push({ min: t.min, tipus: "targeta-" + t.color, costat: c, nom: N(t.nom) }));
    e.canvis.forEach(x => ev.push({ min: x.min, tipus: "canvi", costat: c, entra: N(x.entra), surt: N(x.surt) }));
  });
  const ordre = { gol: 0, penal: 0, propia: 0 };
  ev.sort((a, b) => (a.min ?? 999) - (b.min ?? 999) || (ordre[a.tipus] ?? 1) - (ordre[b.tipus] ?? 1));
  const out = { escuts: acta.escuts, arbitre: acta.arbitres.find(a => a.rol === "Àrbitre")?.nom || null, estadi: acta.estadi, minutAMinut: ev };
  if (ambNoms) out.alineacions = acta.equips.map(e => ({
    titulars: e.titulars.map(j => ({ n: j.n, nom: nomPropi(j.nom) })),
    suplents: e.suplents.map(j => ({ n: j.n, nom: nomPropi(j.nom) })),
    tecnics: e.tecnics.filter(t => /entrenador/i.test(t.rol)).map(t => ({ rol: /2/.test(t.rol) ? "Segon entrenador" : "Entrenador", nom: nomPropi(t.nom) })),
  }));
  return out;
}

// ---------- Escuts dels clubs (de les actes) ----------
// Nom del club sense la lletra de l'equip: «ALCUDIA "A"» -> «ALCUDIA»
export const clauClub = n => (n || "").toUpperCase().replace(/\s*"[A-Z]"\s*$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
async function baixaEscuts(partits, detalls) {
  const { mkdir, writeFile: wf, access } = await import("node:fs/promises");
  const { createHash } = await import("node:crypto");
  const dir = join(ARREL, "img", "escuts"); await mkdir(dir, { recursive: true });
  const mapa = {};
  for (const p of partits) {
    const e = detalls[p.id]?.escuts; if (!e) continue;
    [p.local, p.visitant].forEach((n, i) => { if (e[i] && !mapa[clauClub(n)]) mapa[clauClub(n)] = e[i]; });
  }
  // Es conserven els escuts que ja hi havia (també els que afegeix actualitza-classificacions.mjs).
  let sortida = {};
  try { const { readFile } = await import("node:fs/promises"); const t = await readFile(join(ARREL, "dades", "escuts.js"), "utf8");
    sortida = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)); } catch {}
  for (const [club, url] of Object.entries(mapa)) {
    const ext = (/\.(png|jpe?g|gif|webp)$/i.exec(url)?.[1] || "jpg").toLowerCase();
    const fitxer = createHash("sha1").update(url).digest("hex").slice(0, 12) + "." + ext;
    try { await access(join(dir, fitxer)); }
    catch {
      try { const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; web-ce-sineu/1.0)" } });
        if (!r.ok) continue; await wf(join(dir, fitxer), Buffer.from(await r.arrayBuffer())); await espera(300); }
      catch { continue; }
    }
    sortida[club] = "img/escuts/" + fitxer;
  }
  await wf(join(ARREL, "dades", "escuts.js"), "// Fitxer generat per eines/actualitza-detalls.mjs i actualitza-classificacions.mjs. Escuts dels clubs (FFIB).\nwindow.ESCUTS = " + JSON.stringify(sortida, null, 0).replace(/,"/g, ',\n"') + ";\n");
  console.log(`Escuts: ${Object.keys(sortida).length} clubs`);
}

// ---------- Xarxa (mateixa tècnica que actualitza-partits.mjs) ----------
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
async function novaSessio(intent = 0) { galetes.clear(); peticions = 0;
  try { await obte("https://www.ffib.es/Fed/"); } catch (e) { if (intent >= 3) throw e; await espera(15000 * (intent + 1)); return novaSessio(intent + 1); } }
const espera = ms => new Promise(r => setTimeout(r, ms));
async function baixaActa(id, reintent = false) {
  if (peticions >= 6) await novaSessio();
  peticions++;
  const html = await obte(ACTA + id);
  if (!/Ficha de Partido/i.test(html) || !/Titulares/.test(html)) {
    if (reintent) return null;
    await espera(5000); await novaSessio(); return baixaActa(id, true);
  }
  return html;
}
const llegeixJS = async f => { const t = await readFile(f, "utf8"); return JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1)); };

async function main() {
  const { partits } = await llegeixJS(PARTITS);
  let vell = {}; try { vell = (await llegeixJS(SORTIDA)).partits || {}; } catch { /* primera vegada */ }
  const fa10 = new Date(Date.now() - 10 * 864e5).toISOString().slice(0, 10);
  const jugats = partits.filter(p => p.gols);
  const fa4 = new Date(Date.now() - 4 * 864e5).toISOString().slice(0, 10);
  // Gols que no quadren: a base sovint no hi ha golejadors, així que només es reintenta 2 dies.
  const fa2 = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10), avui = new Date().toISOString().slice(0, 10);
  const incompleta = (d, p) => !d || !d.alineacions || (!d.golsQuadren && p.data >= fa2);
  const cal = nomesIds.length ? jugats.filter(p => nomesIds.includes(p.id))
    : pendents ? jugats.filter(p => p.data >= fa4 && p.data <= avui && incompleta(vell[p.id], p))
    : jugats.filter(p => tots || !vell[p.id] || p.data >= fa10);
  if (pendents && !cal.length) { console.log("Cap acta pendent"); return; }
  console.log(`Actes per baixar: ${cal.length} de ${jugats.length} partits jugats`);
  await novaSessio();
  const nou = { ...vell }; let ok = 0, ko = 0, avisos = 0;
  // Si la FFIB no dona l'acta a la primera (va saturada), es torna a provar fins a 3 vegades dins la mateixa passada.
  let cua = cal;
  for (let volta = 0; volta < 4 && cua.length; volta++) {
  if (volta) { console.log(`Reintent ${volta}: ${cua.length} actes`); await espera(20000 * volta); try { await novaSessio(); } catch {} }
  const fallades = []; ko = 0;
  for (const p of cua) {
    try {
      let html; try { html = await baixaActa(p.id); } catch { html = null; }
      if (!html) { ko++; fallades.push(p); continue; }
      const acta = analitzaActa(html);
      const d = prepara(acta, EQUIPS_AMB_NOMS.includes(p.equip));
      // Control: els gols de l'acta han de quadrar amb el resultat oficial.
      const g = [0, 1].map(c => d.minutAMinut.filter(e => ["gol", "penal", "propia"].includes(e.tipus) && e.costat === c).length);
      d.golsQuadren = g[0] === p.gols[0] && g[1] === p.gols[1];
      if (!d.golsQuadren) { avisos++; if (process.env.DEBUG) console.warn("No quadra", p.id, g, p.gols); }
      nou[p.id] = d; ok++;
    } catch (e) { ko++; fallades.push(p); console.warn(p.id, e.message); }
    await espera(1500);
  }
  cua = fallades.filter(p => p.data >= fa4); // només es reinsisteix amb els partits recents
  }
  await baixaEscuts(partits, nou);
  if (Object.keys(nou).length === 0) throw new Error("No s'ha pogut llegir cap acta: no es sobreescriuen les dades.");
  await writeFile(SORTIDA, "// Fitxer generat automàticament per eines/actualitza-detalls.mjs. No l'editeu a mà.\n// Base: sense noms de jugadors (vegeu EQUIPS_AMB_NOMS).\nwindow.DETALLS_FFIB = "
    + JSON.stringify({ actualitzat: new Date().toISOString(), font: "FFIB · Fitxa de partit", partits: nou }).replace(/},"(\d{5,})":/g, '},\n"$1":') + ";\n");
  console.log(`OK: ${ok} actes llegides, ${ko} sense acta, ${avisos} amb gols que no quadren -> ${SORTIDA}`);
}

if (process.argv[1] && (await import("node:fs")).realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(e.message); process.exit(1); });
