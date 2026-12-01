import {
  SENTENCE_FIXES,
  PARAGRAPH_SETS,
  OPENINGS,
  PLAN_FIELDS,
  STEP5_TASK,
  PROMPTS,
} from "@/data/skriva7";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const lines = (n) => Array.from({ length: n }, () => '<div class="line"></div>').join("");

// Opens an A4 workbook of all seven steps, with the key at the back.
export function printSkriva7() {
  const win = window.open("", "_blank");
  if (!win) return;

  const step1 = SENTENCE_FIXES.map((i) => `<li>${esc(i.wrong)}${lines(1)}</li>`).join("");

  const step2 = PARAGRAPH_SETS.map(
    (s) =>
      `<div class="block"><p><b>${esc(s.notes)}</b> <span class="tag">${esc(s.connector)}</span></p>${lines(3)}</div>`
  ).join("");

  const openings = OPENINGS.map(
    (o) => `<tr><td><b>${esc(o.type)}</b></td><td>${esc(o.opening)}</td><td>${esc(o.ending)}</td></tr>`
  ).join("");

  const step4 = PLAN_FIELDS.map(
    (f) => `<div class="block"><p class="label">${esc(f.label)}</p>${lines(1)}</div>`
  ).join("");

  const step7 = PROMPTS.map((p) => `<li>${esc(p)}</li>`).join("");

  const facit = SENTENCE_FIXES.map(
    (i) => `<li>${esc(i.right)}<br><span class="muted">${esc(i.rule)}</span></li>`
  ).join("");

  win.document.write(`<!doctype html><html lang="sv"><head><meta charset="utf-8">
<title>Skriva i sju steg · SFI 3D</title>
<style>
  @page { size: A4; margin: 16mm; }
  * { box-sizing: border-box; }
  body { font-family: Inter, Arial, sans-serif; font-size: 11pt; color: #161d27; margin: 0; }
  h1 { font-size: 18pt; margin: 0 0 2mm; }
  h2 { font-size: 13pt; margin: 7mm 0 2mm; border-bottom: 1px solid #d7dbe1; padding-bottom: 1mm; }
  p { margin: 0 0 2mm; }
  ol { margin: 0; padding-left: 6mm; }
  li { margin-bottom: 3mm; line-height: 1.5; }
  .line { border-bottom: 1px solid #b9c0c9; height: 7mm; margin-top: 1mm; }
  .block { margin-bottom: 4mm; }
  .label { font-size: 10pt; color: #67707e; margin: 0; }
  .tag { font-size: 9pt; color: #154184; border: 1px solid #154184; border-radius: 3px; padding: 0 1.5mm; }
  .muted { color: #67707e; font-size: 9.5pt; }
  table { width: 100%; border-collapse: collapse; font-size: 10pt; }
  th, td { border: 1px solid #d7dbe1; padding: 1.5mm 2mm; text-align: left; vertical-align: top; }
  th { background: #f2f4f7; }
  .facit { page-break-before: always; }
  .intro { color: #67707e; font-size: 10pt; }
</style></head><body>
<h1>Skriva i sju steg · SFI 3D</h1>
<p class="intro">Namn: ______________________________ &nbsp;&nbsp; Datum: ______________</p>

<h2>Steg 1 · Rätta meningen</h2>
<ol>${step1}</ol>

<h2>Steg 2 · Skriv ett stycke (poäng → skäl → exempel)</h2>
${step2}

<h2>Steg 3 · Öppning och avslutning</h2>
<table><thead><tr><th>Typ</th><th>Öppning</th><th>Avslutning</th></tr></thead><tbody>${openings}</tbody></table>

<h2>Steg 4 · Planera (5 minuter)</h2>
${step4}

<h2>Steg 5 · Hela texten (150–200 ord, utan hjälp)</h2>
<p>${esc(STEP5_TASK)}</p>
${lines(10)}

<h2>Steg 7 · Skriv på tid (30 minuter)</h2>
<ol>${step7}</ol>
${lines(6)}

<div class="facit">
  <h2>Facit · Steg 1</h2>
  <ol>${facit}</ol>
</div>
</body></html>`);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 300);
}