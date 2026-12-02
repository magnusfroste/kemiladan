#!/usr/bin/env node
/* verify.cjs – Kemilådan. Oberoende kontroll: en handskriven facitlista per fråga
   (svarsnyckel + ett ord som måste finnas i rätt kort), plus struktur, rösttäckning
   och att appen inte innehåller talsyntes. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
global.window = {};
require('./public/data.js');
const D = global.window.KL;
const F = D.FRAGOR;
let fel = 0, n = 0;
const ok = (villkor, text) => { n++; if (!villkor) { fel++; console.log('FEL:', text); } };

/* ---- handskriven facit: [nyckel, ord i rätt kort] ---- */
const FACIT = [
  ['a', 'fräter'], ['b', 'eld'], ['c', 'giftigt'], ['a', 'naturen'], ['b', 'brand'],
  ['a', 'klorgas'], ['c', '112'], ['b', 'släck'], ['a', 'burk'], ['c', 'avloppet'],
  ['a', 'Apoteket'], ['b', 'Miljöstationen'], ['c', 'Batterilådan'], ['b', 'Miljöstationen'], ['a', 'Avloppet']
];

ok(F.length === 15, `15 frågor (${F.length})`);
[1, 2, 3].forEach((lv) => ok(F.filter((f) => f.niva === lv).length === 5, `5 frågor i nivå ${lv}`));
ok(F.every((f) => f.alt.length === 3), 'alla frågor har tre kort');
ok(F.every((f) => new Set(f.alt.map((a) => a.k)).size === 3), 'tre olika nycklar per fråga');
ok(F.every((f) => f.alt.some((a) => a.k === f.ratt)), 'rätt nyckel finns bland korten');
ok(F.every((f) => new Set(f.alt.map((a) => a.t)).size === 3), 'tre olika korttexter');

F.forEach((f, i) => {
  const [nyckel, ord] = FACIT[i];
  const ratt = f.alt.find((a) => a.k === f.ratt);
  ok(f.ratt === nyckel, `fråga ${i + 1}: rätt nyckel ${f.ratt} men facit säger ${nyckel}`);
  ok(ratt.t.toLowerCase().includes(ord.toLowerCase()),
     `fråga ${i + 1}: rätt kort "${ratt.t}" innehåller inte "${ord}"`);
  ok(!f.fraga.toLowerCase().includes(ratt.t.toLowerCase()),
     `fråga ${i + 1}: frågan avslöjar svaret`);
  ok(f.forkl.length > 40, `fråga ${i + 1}: förklaringen är för kort`);
  ok(!/\d{1,2}:\d{2}/.test(f.fraga), `fråga ${i + 1}: ingen klocka`);
});

/* nivå 1 ska handla om märken, nivå 2 om situationer, nivå 3 om platser */
ok(F.filter((f) => f.niva === 1).every((f) => f.scen.pikto), 'nivå 1 visar ett faromärke');
ok(F.filter((f) => f.niva === 2).every((f) => f.scen.situation), 'nivå 2 visar en situation');
ok(F.filter((f) => f.niva === 3).every((f) => f.scen.foremal), 'nivå 3 visar ett föremål');
ok(F.filter((f) => f.niva === 3).every((f) => f.alt.every((a) => (a.p ? D.PLATS[a.p] : true))), 'nivå 3 har bara platser som kort');

/* rösttäckning */
const meningar = D.allaMeningar();
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const karta = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const saknas = meningar.filter((m) => !karta[m]);
ok(saknas.length === 0, `${saknas.length} meningar saknar mp3: ${saknas.slice(0, 3).join(' | ')}`);
meningar.forEach((m) => {
  const id = karta[m];
  if (id) ok(fs.existsSync(path.join(__dirname, 'public/ljud', id + '.mp3')), `fil saknas för "${m.slice(0, 30)}"`);
});
const fragor = meningar.filter((m) => m.endsWith('?')).length;
ok(fragor >= 13, `frågorna är med i röstlistan (${fragor})`);

/* ingen talsyntes, kodsnutten med */
const app = fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
ok(!/speechSynthesis/.test(app + html), 'ingen talsyntes i koden');
ok(/skolappar\.org\/kotten\.js/.test(html), 'kotten.js finns');
ok(/lang="sv"/.test(html), 'lang="sv"');

console.log(`\n${n} kontroller, ${fel} fel`);
process.exit(fel ? 1 : 0);
