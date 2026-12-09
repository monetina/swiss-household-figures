// Read a few figures from «Swiss household figures» (Monetina, CC BY 4.0).
// In the package folder:     node examples/js/read-figures.mjs
// From a copy on the web:    node examples/js/read-figures.mjs https://monetina.ch/daten/swiss-household-figures
//                            (or https://raw.githubusercontent.com/monetina/swiss-household-figures/main)
// Node 18 or later, no packages.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const BASE = (process.argv[2] || fileURLToPath(new URL('../..', import.meta.url))).replace(/[\\/]$/, '');

// CSV as in RFC 4180: commas, double quotes, line breaks inside quotes
function parse(text) {
  const out = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i += 1; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); out.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); out.push(row); }
  return out;
}

// the rows of data/<name>.csv as objects; every value is text, an empty cell is ''
async function rows(name) {
  const where = `${BASE}/data/${name}.csv`;
  const text = /^https?:\/\//.test(where) ? await (await fetch(where)).text() : await readFile(where, 'utf8');
  const [header, ...lines] = parse(text);
  return lines.map((cells) => Object.fromEntries(header.map((h, i) => [h, cells[i] ?? ''])));
}

const ADULTS = 'Adults 2027';
const cantons = (await rows('health-insurance-premiums-2027-by-canton')).filter((r) => r.Code !== 'CH');
const low = cantons.reduce((a, b) => (Number(b[ADULTS]) < Number(a[ADULTS]) ? b : a));
const high = cantons.reduce((a, b) => (Number(b[ADULTS]) > Number(a[ADULTS]) ? b : a));
console.log(`Health insurance 2027, adults: lowest mean premium ${low.Canton}, CHF ${Number(low[ADULTS]).toFixed(2)} a month; highest ${high.Canton}, CHF ${Number(high[ADULTS]).toFixed(2)}`);

const zurich = (await rows('pillar-3a-tax-saving-2026-by-canton')).find((r) => r.Code === 'ZH' && r.Status === 'single' && Number(r['Gross salary (CHF)']) === 100000);
console.log(`Pillar 3a, single, gross salary CHF 100000, Zurich: saves CHF ${zurich['Saving (CHF)']} of tax (rank ${zurich.Rank} of 26)`);

const figure = (await rows('swiss-figures-2027')).find((r) => r.Figure === 'KVG.adultMaxCoinsurance');
console.log(`Maximum co-payment for adults (KVG): CHF ${figure.Value} a year`);

const single = (await rows('example-budgets-2027')).find((r) => r['Household code'] === 'single');
console.log(`Example budget, single person: CHF ${single['Total incl. rent (CHF)']} a month including rent`);
