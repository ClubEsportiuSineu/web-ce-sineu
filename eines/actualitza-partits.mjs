#!/usr/bin/env node
// Actualitza els partits i resultats de tots els equips del CE Sineu
// a partir del buscador públic de partits de la FFIB.
//
// Ús setmanal:   node eines/actualitza-partits.mjs
//   (revisa de 3 setmanes enrere a 6 setmanes endavant i ho fusiona amb el que ja hi ha)
// Temporada sencera:  node eines/actualitza-partits.mjs --temporada
// Interval concret:   node eines/actualitza-partits.mjs --des-de 2026-08-31 --fins 2027-06-30
// Sortida: dades/partits-ffib.js  (window.PARTITS_FFIB = {...})
//
// No necessita cap dependència (Node 18 o posterior).

import { writeFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const CLUB = "1025";            // codi FFIB del Club Esportiu Sineu
const TEMPORADA = "22";         // 2026-2027 a la FFIB
const BASE = "https://www.ffib.es/Fed/NPcd/NFG_LstPartidos";
const ARREL = join(dirname(fileURLToPath(import.meta.url)), "..");
const SORTIDA = join(ARREL, "dades", "partits-ffib.js");

// Competició de la FFIB -> equip de la web. L'ordre importa.
const EQUIPS = [
  [/TERCERA FEDERACION/, "primer"],
  [/^PRIMERA REGIONAL/, "filial"],
  [/FEMENINA AUTONOMICA/, "femeni"],
  [/FEMENINA REGIONAL/, "femeni-filial"],
  [/JUVENIL/, "juvenil"],
  [/CADETE/, "cadet"],
  [/FEMENINO ALEV/, "alevi-infantil-femeni"],
  [/INFANTIL SUB 13/, "infantil-1"],
  [/INFANTIL/, "infantil-2"],
  [/ALEVIN SUB-11/, "alevi-1"],
  [/ALEVIN/, "alevi-2"],
  [/BENJAMINES SUB-9/, "benjami-1"],
  [/PRE BENJAMIN SUB-7/, "prebenjami-1"],
  [/PRE BENJAMIN/, "prebenjami-2"],
  [/BENJAMIN/, "benjami-2"],
];

const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const avui = new Date();
const sencera = process.argv.includes("--temporada");
const iniciTemp = new Date(`${avui.getMonth() >= 6 ? avui.getFullYear() : avui.getFullYear() - 1}-08-31`);
const fiTemp = new Date(`${avui.getMonth() >= 6 ? avui.getFullYear() + 1 : avui.getFullYear()}-06-30`);
const desDe = new Date(arg("--des-de", "") || (sencera ? iniciTemp : new Date(avui.getTime() - 21 * 864e5)));
const fins = new Date(arg("--fins", "") || (sencera ? fiTemp : new Date(avui.getTime() + 42 * 864e5)));

const dma = d => `${String(d.getDate()).padStart(2, "0")}-${String(d.getMonth() + 1).padStart(2, "0")}-${d.getFullYear()}`;
const ENT = { "&nbsp;": " ", "&quot;": '"', "&amp;": "&", "&lt;": "<", "&gt;": ">", "&#39;": "'", "&ordf;": "ª", "&ordm;": "º" };
const net = s => (s || "").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, m => ENT[m] ?? (m.startsWith("&#") ? String.fromCharCode(parseInt(m.slice(2))) : m)).replace(/\s+/g, " ").trim();

export function analitza(html) {
  // Recorrem el document en ordre: capçalera de dia, capçalera de competició i files de partit.
  const out = []; let data = null, comp = "", grup = "";
  const re = /fa-calendar-o[^>]*><\/i>\s*(\d\d)-(\d\d)-(\d{4})|fa-trophy[^>]*><\/i>([\s\S]*?)<\/strong>([^<]*)<\/t[hd]>|<tr[^>]*>\s*<td[^>]*>\s*(\d{5,})\s*<\/td>([\s\S]*?)<\/tr>/gi;
  for (const m of html.matchAll(re)) {
    if (m[1]) { data = `${m[3]}-${m[2]}-${m[1]}`; continue; }
    if (m[4] !== undefined) { comp = net(m[4]); grup = net(m[5]).replace(/^,\s*/, ""); continue; }
    const tds = [...m[7].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(x => x[1]);
    if (tds.length < 7) continue;
    const [local, visitant] = tds[0].split(/<br\s*\/?>/i).map(net);
    const equip = (EQUIPS.find(([r]) => r.test(comp)) || [, null])[1];
    const res = net(tds[6]).replace(/\s/g, "");
    out.push({
      id: m[6], equip, competicio: comp, grup, data, hora: net(tds[4]) || null,
      jornada: parseInt(net(tds[5])) || null, local, visitant, camp: net(tds[3]) || null,
      gols: /^\d+-\d+$/.test(res) ? res.split("-").map(Number) : null,
      nota: /^\d+-\d+$|^-?$/.test(res) ? null : net(tds[6]),   // p. ex. «Aplazado»
    });
  }
  return out;
}

// La FFIB obre una sessió anònima amb redireccions i galetes: les seguim a mà.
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
  try { await obte("https://www.ffib.es/Fed/"); } catch (e) { if (intent >= 3) throw e; await new Promise(r => setTimeout(r, 15000 * (intent + 1))); return novaSessio(intent + 1); } }
async function baixa(d1, d2, reintent = false) {
  // La FFIB deixa de respondre resultats després d'unes quantes consultes per sessió.
  if (peticions >= 6) await novaSessio();
  peticions++;
  const html = await obte(`${BASE}?cod_primaria=1000111&Consulta=1&Sch_Cod_Temporada=${TEMPORADA}&Sch_Clave_Acceso_Club=${CLUB}&Club=${CLUB}&Sch_Fecha_Desde=${dma(d1)}&Sch_Fecha_Hasta=${dma(d2)}&NPcd_PageLines=300`);
  if (!reintent && analitza(html).length === 0) { await new Promise(r => setTimeout(r, 5000)); await novaSessio(); return baixa(d1, d2, true); }
  return html;
}

async function main() {
  await novaSessio();
  const tots = new Map();
  // Conservam el que ja teníem (historial) i hi fusionam el que torna la FFIB.
  if (!sencera) try {
    const txt = await readFile(SORTIDA, "utf8");
    const vell = JSON.parse(txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1));
    for (const p of vell.partits) tots.set(p.id, p);
  } catch { /* primera vegada */ }
  // La FFIB no retorna res amb intervals llargs: demanam blocs de 14 dies.
  for (let d = new Date(desDe); d <= fins; d.setDate(d.getDate() + 14)) {
    const e = new Date(d); e.setDate(e.getDate() + 13);
    const bloc = analitza(await baixa(d, e));
    if (process.env.DEBUG) console.log(dma(d), bloc.length);
    for (const p of bloc) tots.set(p.id, p);
    await new Promise(r => setTimeout(r, 1500));  // sense presses amb el servidor
  }
  const partits = [...tots.values()].filter(p => p.data >= iniciTemp.toISOString().slice(0, 10)).sort((a, b) => (a.data + (a.hora || "99")).localeCompare(b.data + (b.hora || "99")));
  if (partits.length === 0) throw new Error("La FFIB no ha retornat cap partit: no es sobreescriuen les dades.");
  const sense = partits.filter(p => !p.equip);
  if (sense.length) console.warn("Competicions sense equip assignat:", [...new Set(sense.map(p => p.competicio))]);
  const dades = { actualitzat: new Date().toISOString(), font: "FFIB · Buscador de partits", club: CLUB, partits };
  await mkdir(dirname(SORTIDA), { recursive: true });
  await writeFile(SORTIDA, "// Fitxer generat automàticament per eines/actualitza-partits.mjs. No l'editeu a mà.\nwindow.PARTITS_FFIB = " + JSON.stringify(dades, null, 0).replace(/},{/g, "},\n{") + ";\n");
  const jugats = partits.filter(p => p.gols).length;
  console.log(`OK: ${partits.length} partits (${jugats} amb resultat) -> ${SORTIDA}`);
}

if (process.argv[1] && (await import("node:fs")).realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(e.message); process.exit(1); });
