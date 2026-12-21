// Diu si ara hi ha algun partit del Sineu en joc o acabat de jugar sense resultat
// (des de 15 minuts abans de l'inici fins a 4 hores després). Escriu «si» o «no».
// El fa servir el workflow per consultar la FFIB més sovint només quan cal.
import { readFile } from "node:fs/promises";
const t = await readFile(new URL("../dades/partits-ffib.js", import.meta.url), "utf8");
const { partits } = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
const ara = Date.now();
const hora = p => { // data i hora són hora de Mallorca
  const d = new Date(`${p.data}T${p.hora}:00`);
  const off = new Intl.DateTimeFormat("en", { timeZone: "Europe/Madrid", timeZoneName: "shortOffset" }).formatToParts(d).find(x => x.type === "timeZoneName").value;
  const h = +(off.match(/[+-]\d+/)?.[0] || 1);
  return Date.UTC(...p.data.split("-").map((x, i) => i === 1 ? x - 1 : +x), ...p.hora.split(":").map(Number)) - h * 3600e3;
};
const enJoc = partits.some(p => !p.gols && p.hora && /^\d\d:\d\d$/.test(p.hora) && ara >= hora(p) - 15 * 60e3 && ara <= hora(p) + 4 * 3600e3);
console.log(enJoc ? "si" : "no");
