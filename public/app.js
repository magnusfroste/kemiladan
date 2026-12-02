/* app.js – Kemilådan. Kemi åk 4–6: vanliga kemikalier i hemmet, deras märkning,
   användning och hur de hanteras och lämnas (Lgr22 KE.4-6.1.8). */
(function () {
'use strict';
const D = window.KL;
const FRAGOR = D.FRAGOR, FRASER = D.FRASER, PLATS = D.PLATS;
const $ = (s) => document.querySelector(s);

const S = { niva: 1, upp: [], i: 0, stjarnor: [0, 0, 0], svarat: false, fel: 0, ljud: true };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

/* ---------- faropiktogram, ritade i kod ---------- */
const PIK = {
  frätande: () => `<g>
    <rect x="22" y="10" width="14" height="44" rx="6" fill="#3A3733" transform="rotate(-50 29 32)"/>
    <rect x="80" y="10" width="14" height="44" rx="6" fill="#3A3733" transform="rotate(-50 87 32)"/>
    <path d="M48 52 q6 9 0 14 q-6 -5 0 -14z M50 72 q5 8 0 12 q-5 -4 0 -12z" fill="#3A3733"/>
    <path d="M106 52 q6 9 0 14 q-6 -5 0 -14z M108 72 q5 8 0 12 q-5 -4 0 -12z" fill="#3A3733"/>
    <path d="M18 92 h52 v16 h-52z" fill="#3A3733"/>
    <path d="M40 92 q8 12 16 0z" fill="#FBF7EF"/>
    <path d="M82 108 v-12 q0 -6 6 -6 h30 q6 0 6 6 v12z" fill="#3A3733"/>
    <path d="M86 90 v-6 a3 3 0 0 1 6 0 v6 M94 90 v-8 a3 3 0 0 1 6 0 v8 M102 90 v-8 a3 3 0 0 1 6 0 v8 M110 90 v-6 a3 3 0 0 1 6 0 v6" fill="#3A3733"/>
    <path d="M100 90 q6 10 12 0z" fill="#FBF7EF"/>
  </g>`,
  brandfarligt: () => `<g>
    <path d="M70 24 q22 26 18 46 q-2 20 -18 26 q-16 -6 -18 -26 q-2 -16 10 -30 q2 12 8 16 q6 -14 0 -32z" fill="#E08A2E"/>
    <path d="M70 62 q10 12 6 22 q-3 8 -6 10 q-4 -3 -6 -10 q-4 -10 6 -22z" fill="#FBF7EF"/>
  </g>`,
  giftigt: () => `<g>
    <path d="M30 104 L110 76 M30 76 L110 104" stroke="#3A3733" stroke-width="9" stroke-linecap="round"/>
    <g fill="#3A3733"><circle cx="28" cy="72" r="6"/><circle cx="24" cy="80" r="6"/><circle cx="112" cy="72" r="6"/><circle cx="116" cy="80" r="6"/><circle cx="28" cy="108" r="6"/><circle cx="24" cy="100" r="6"/><circle cx="112" cy="108" r="6"/><circle cx="116" cy="100" r="6"/></g>
    <path d="M70 22 q30 0 30 30 q0 18 -12 26 l6 16 h-48 l6 -16 q-12 -8 -12 -26 q0 -30 30 -30z" fill="#3A3733"/>
    <circle cx="58" cy="50" r="8" fill="#FBF7EF"/><circle cx="82" cy="50" r="8" fill="#FBF7EF"/>
    <path d="M64 74 h12 v14 h-12z" fill="#FBF7EF"/>
  </g>`,
  miljofarligt: () => `<g>
    <path d="M40 100 v-34 h6 v34z" fill="#6E6758"/>
    <path d="M46 66 q-16 -2 -18 -18 q16 -2 18 18z" fill="#6E6758"/>
    <path d="M46 74 q16 -4 16 -20 q-16 0 -16 20z" fill="#6E6758"/>
    <path d="M74 92 q14 -16 30 0 q-4 10 -15 10 q-11 0 -15 -10z" fill="#3E7FA6"/>
    <path d="M104 92 l10 -8 v16z" fill="#3E7FA6"/>
    <circle cx="82" cy="96" r="2.4" fill="#FBF7EF"/>
  </g>`,
  oxiderande: () => `<g>
    <circle cx="70" cy="70" r="26" fill="none" stroke="#3A3733" stroke-width="6"/>
    <path d="M70 96 q-14 -2 -14 -14 q0 -10 10 -16 q0 8 4 10 q4 -6 0 -16 q16 8 16 22 q0 12 -16 14z" fill="#E08A2E"/>
  </g>`
};

function piktoSvg(namn, storlek) {
  const s = storlek || 150;
  return `<svg viewBox="0 0 140 140" width="${s}" height="${s}" role="img" aria-label="${D.PIKTO[namn] || namn}">
    <path d="M70 5 L135 70 L70 135 L5 70 Z" fill="#FBF7EF" stroke="#D6554A" stroke-width="7" stroke-linejoin="round"/>
    <g transform="translate(70 70) scale(.68) translate(-70 -70)"><g transform="translate(0,10)">${PIK[namn]()}</g></g></svg>`;
}

/* ---------- behållare (nivå 1) ---------- */
function behallare(form, farg) {
  const F = {
    flaska: `<path d="M86 34 h28 v18 l14 26 v62 a10 10 0 0 1 -10 10 h-36 a10 10 0 0 1 -10 -10 v-62 l14 -26z" fill="${farg}" opacity=".85"/>
             <rect x="86" y="24" width="28" height="14" rx="4" fill="#6E6758"/>
             <rect x="82" y="96" width="36" height="34" rx="4" fill="#FBF7EF"/>`,
    dunk:   `<path d="M74 44 h52 v100 a8 8 0 0 1 -8 8 h-36 a8 8 0 0 1 -8 -8z" fill="${farg}" opacity=".85"/>
             <rect x="94" y="30" width="12" height="16" rx="3" fill="#6E6758"/>
             <path d="M74 44 h10 v18 h-10z" fill="#6E6758" opacity=".6"/>
             <rect x="82" y="92" width="36" height="36" rx="4" fill="#FBF7EF"/>`,
    burk:   `<rect x="66" y="46" width="68" height="102" rx="12" fill="${farg}" opacity=".85"/>
             <rect x="62" y="34" width="76" height="16" rx="6" fill="#6E6758"/>
             <rect x="78" y="92" width="44" height="40" rx="4" fill="#FBF7EF"/>`
  };
  return F[form] || F.flaska;
}

/* ---------- situationer (nivå 2) ---------- */
const SIT = {
  hink: () => `<g>
    <rect x="52" y="70" width="96" height="66" rx="10" fill="#8FA6B4"/>
    <rect x="58" y="76" width="84" height="16" rx="6" fill="#6E8B9C"/>
    <path d="M60 70 q40 -34 80 0" stroke="#6E6758" stroke-width="6" fill="none"/>
    <g transform="rotate(-10 76 57)"><rect x="66" y="40" width="20" height="34" rx="4" fill="#D6554A"/><rect x="71" y="32" width="10" height="10" rx="2" fill="#3A3733"/></g>
    <g transform="rotate(10 114 54)"><rect x="104" y="34" width="20" height="40" rx="4" fill="#3E7FA6"/><rect x="109" y="26" width="10" height="10" rx="2" fill="#3A3733"/></g>
    <g fill="#9CCFE6" opacity=".9"><circle cx="96" cy="66" r="4"/><circle cx="112" cy="60" r="3"/></g>
  </g>`,
  munnen: () => `<g>
    <circle cx="100" cy="72" r="40" fill="#F0D9B0"/>
    <circle cx="86" cy="62" r="5" fill="#2C2A26"/><circle cx="114" cy="62" r="5" fill="#2C2A26"/>
    <ellipse cx="100" cy="94" rx="16" ry="12" fill="#8A4B44"/>
    <rect x="132" y="86" width="26" height="26" rx="6" fill="#FBF7EF" stroke="#3E7FA6" stroke-width="4"/>
    <circle cx="145" cy="99" r="6" fill="#7FB6D9"/>
  </g>`,
  ljus: () => `<g>
    <rect x="88" y="76" width="24" height="52" rx="4" fill="#F0E4C8"/>
    <path d="M100 76 v-6" stroke="#3A3733" stroke-width="3"/>
    <path d="M100 38 q16 20 0 34 q-16 -14 0 -34z" fill="#E08A2E"/>
    <path d="M100 54 q8 10 0 17 q-8 -7 0 -17z" fill="#F6D37A"/>
    <rect x="34" y="92" width="22" height="36" rx="4" fill="#D6554A" transform="rotate(-14 45 110)"/>
    <rect x="42" y="84" width="8" height="12" rx="2" fill="#3A3733"/>
    <g transform="rotate(12 140 112)"><rect x="128" y="96" width="24" height="32" rx="4" fill="#7A5AA6"/><rect x="134" y="86" width="12" height="11" rx="2" fill="#3A3733"/></g>
  </g>`,
  vask: () => `<g>
    <rect x="30" y="60" width="140" height="18" rx="8" fill="#C9D3D9"/>
    <path d="M60 78 h80 v26 a14 14 0 0 1 -14 14 h-52 a14 14 0 0 1 -14 -14z" fill="#DCE5EA"/>
    <rect x="96" y="40" width="10" height="24" rx="4" fill="#8FA6B4"/>
    <path d="M106 44 h16 v8" stroke="#8FA6B4" stroke-width="6" fill="none"/>
    <g transform="rotate(-28 50 46)"><rect x="45" y="12" width="10" height="34" rx="4" fill="#8A5A33"/><rect x="43" y="44" width="14" height="9" rx="2" fill="#A9B4BC"/><path d="M43 53 h14 l-2 14 q-5 4 -10 0z" fill="#7A5AA6"/></g>
    <g fill="#7A5AA6" opacity=".8"><circle cx="76" cy="92" r="5"/><circle cx="92" cy="100" r="4"/><circle cx="110" cy="94" r="3"/></g>
  </g>`,
  hink2: () => `<g>
    <rect x="56" y="66" width="88" height="70" rx="10" fill="#8FA6B4"/>
    <rect x="62" y="72" width="76" height="18" rx="6" fill="#A9C6D6"/>
    <path d="M64 66 q36 -30 72 0" stroke="#6E6758" stroke-width="6" fill="none"/>
    <path d="M78 78 q10 8 0 16 q-10 -8 0 -16z" fill="#FBF7EF" opacity=".8"/>
    <path d="M118 86 q8 6 0 14 q-8 -6 0 -14z" fill="#FBF7EF" opacity=".7"/>
  </g>`
};

/* ---------- föremål (nivå 3) ---------- */
const FOREMAL = {
  medicin: () => `<g>
    <rect x="66" y="52" width="68" height="88" rx="10" fill="#FBF7EF" stroke="#3E7FA6" stroke-width="5"/>
    <rect x="62" y="40" width="76" height="16" rx="6" fill="#3E7FA6"/>
    <rect x="82" y="76" width="36" height="8" rx="4" fill="#3E7FA6"/>
    <rect x="96" y="62" width="8" height="36" rx="4" fill="#3E7FA6"/>
    <g fill="#C9D3D9"><circle cx="82" cy="110" r="6"/><circle cx="100" cy="118" r="6"/><circle cx="118" cy="108" r="6"/></g>
  </g>`,
  farg: () => `<g>
    <rect x="58" y="56" width="84" height="84" rx="8" fill="#8FA6B4"/>
    <ellipse cx="100" cy="56" rx="42" ry="10" fill="#B7C7D1"/>
    <ellipse cx="100" cy="58" rx="32" ry="7" fill="#D6554A"/>
    <g transform="rotate(-28 50 40)"><rect x="45" y="6" width="10" height="34" rx="4" fill="#8A5A33"/><rect x="43" y="38" width="14" height="9" rx="2" fill="#A9B4BC"/><path d="M43 47 h14 l-2 14 q-5 4 -10 0z" fill="#D6554A"/></g>
  </g>`,
  batteri: () => `<g>
    <rect x="46" y="58" width="46" height="76" rx="6" fill="#3A3733"/>
    <rect x="46" y="58" width="46" height="22" rx="6" fill="#E8B94A"/>
    <rect x="60" y="48" width="18" height="10" rx="3" fill="#6E6758"/>
    <rect x="110" y="58" width="46" height="76" rx="6" fill="#3A3733"/>
    <rect x="110" y="58" width="46" height="22" rx="6" fill="#C9453D"/>
    <rect x="124" y="48" width="18" height="10" rx="3" fill="#6E6758"/>
  </g>`,
  ogras: () => `<g>
    <rect x="76" y="52" width="48" height="82" rx="8" fill="#4C8C6B"/>
    <rect x="92" y="36" width="16" height="18" rx="3" fill="#6E6758"/>
    <rect x="84" y="86" width="32" height="30" rx="4" fill="#FBF7EF"/>
    <path d="M100 112 v-14 M100 104 q-8 -2 -10 -10 q8 0 10 10 M100 100 q8 -2 10 -10 q-8 0 -10 10" stroke="#4C8C6B" stroke-width="3" fill="#4C8C6B"/>
    <path d="M88 112 L112 90" stroke="#C9453D" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 134 v-14 M56 124 q-8 -2 -10 -10 q8 0 10 10 M56 120 q8 -2 10 -10 q-8 0 -10 10" stroke="#6E8B4A" stroke-width="3" fill="#6E8B4A"/>
  </g>`,
  diskvatten: () => `<g>
    <path d="M50 74 h100 v40 a18 18 0 0 1 -18 18 h-64 a18 18 0 0 1 -18 -18z" fill="#DCE5EA"/>
    <path d="M54 96 h92 v18 a14 14 0 0 1 -14 14 h-64 a14 14 0 0 1 -14 -14z" fill="#9CCFE6"/>
    <circle cx="82" cy="110" r="8" fill="#FBF7EF" opacity=".85"/>
    <circle cx="110" cy="118" r="6" fill="#FBF7EF" opacity=".8"/>
    <circle cx="130" cy="106" r="5" fill="#FBF7EF" opacity=".8"/>
  </g>`
};

/* platsikoner till svarskorten i nivå 3 */
const PLATSIKON = {
  apotek: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Apoteket"><rect x="18" y="18" width="64" height="64" rx="14" fill="#4C8C6B"/><path d="M50 32 v36 M32 50 h36" stroke="#FBF7EF" stroke-width="10" stroke-linecap="round"/></svg>`,
  miljostation: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Miljöstationen"><path d="M50 16 L84 46 H72 v34 H28 V46 H16z" fill="#3E7FA6"/><path d="M40 62 l8 8 l14 -18" stroke="#FBF7EF" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  batteri: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Batterilådan"><rect x="26" y="34" width="48" height="52" rx="8" fill="#E8B94A"/><rect x="42" y="24" width="16" height="12" rx="4" fill="#6E6758"/><path d="M54 44 l-12 20 h10 l-4 16 l14 -22 h-10z" fill="#3A3733"/></svg>`,
  avlopp: () => `<svg viewBox="0 0 100 100" role="img" aria-label="Avloppet"><circle cx="50" cy="54" r="30" fill="#8FA6B4"/><g fill="#FBF7EF"><circle cx="50" cy="40" r="5"/><circle cx="50" cy="68" r="5"/><circle cx="36" cy="54" r="5"/><circle cx="64" cy="54" r="5"/><circle cx="50" cy="54" r="4"/></g></svg>`
};

/* ---------- scen ---------- */
function scenHtml(f) {
  const s = f.scen;
  if (s.pikto) {
    return `<svg viewBox="0 0 200 170" role="img" aria-label="En behållare med faromärke">
      ${behallare(s.form, s.farg)}
      <rect x="72" y="84" width="72" height="70" rx="6" fill="#FBF7EF" stroke="#E3D9C7" stroke-width="2"/>
      <g transform="translate(78,90) scale(0.46)">
        <path d="M70 5 L135 70 L70 135 L5 70 Z" fill="#FBF7EF" stroke="#D6554A" stroke-width="8" stroke-linejoin="round"/>
        <g transform="translate(70 70) scale(.68) translate(-70 -70)"><g transform="translate(0,10)">${PIK[s.pikto]()}</g></g></g>
    </svg>`;
  }
  if (s.situation) return `<svg viewBox="0 0 200 170" role="img" aria-label="En situation i hemmet">${SIT[s.situation]()}</svg>`;
  return `<svg viewBox="0 0 200 170" role="img" aria-label="Ett föremål">${FOREMAL[s.foremal]()}</svg>`;
}

/* ---------- HUD ---------- */
function ritaHud() {
  $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
  $('#stjarnText').textContent = S.stjarnor[S.niva - 1];
  let html = '';
  for (let k = 0; k < S.upp.length; k++) {
    const cls = k < S.i ? 'gjord' : (k === S.i ? 'nu' : '');
    html += `<i class="${cls}"></i>`;
  }
  $('#prickar').innerHTML = html;
}

function startaNiva(n) {
  S.niva = n;
  S.upp = FRAGOR.filter((f) => f.niva === n);
  S.i = 0;
  S.stjarnor[n - 1] = 0;
  $('#startskarm').hidden = true;
  $('#ruta').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  window.skolappar?.event('level', n);
  tala(FRASER.niva[n - 1]);
  ritaUppgift();
}

function ritaUppgift() {
  const f = S.upp[S.i];
  S.svarat = false; S.fel = 0;
  $('#fragText').textContent = f.fraga;
  $('#scen').innerHTML = `<div class="fallkort" role="group" aria-label="Bilden">${scenHtml(f)}</div>`;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  let html = '';
  f.alt.forEach((a) => {
    const ik = (S.niva === 3 && a.p && PLATSIKON[a.p]) ? `<span class="ik">${PLATSIKON[a.p]()}</span>` : '';
    html += `<button class="atg${ik ? ' medikon' : ''}" type="button" data-k="${a.k}" aria-label="${a.t}">
      ${ik}<span class="namn">${a.t}</span></button>`;
  });
  $('#atgard').innerHTML = html;
  $('#nastarad').hidden = true;
  $('#nasta').hidden = true;
  ritaHud();
}

function svara(k) {
  if (S.svarat) return;
  const f = S.upp[S.i];
  if (k === f.ratt) {
    S.svarat = true;
    S.stjarnor[S.niva - 1] += (S.fel === 0 ? 1 : 0);
    document.querySelectorAll('.atg').forEach((b) => {
      if (b.dataset.k === f.ratt) b.classList.add('ratt');
      b.disabled = true;
    });
    $('#svarText').className = 'ratt';
    $('#svarText').textContent = f.forkl;
    tala(f.forkl);
    window.skolappar?.event('round_done', 100);
    $('#nastarad').hidden = false;
    $('#nasta').hidden = false;
    $('#nasta').focus();
  } else {
    S.fel += 1;
    const b = document.querySelector(`.atg[data-k="${k}"]`);
    if (b) { b.classList.add('fel'); setTimeout(() => b.classList.remove('fel'), 700); }
    $('#svarText').className = 'fel';
    if (S.fel === 1) {
      $('#svarText').textContent = FRASER.fel1;
      tala(FRASER.fel1);
    } else {
      S.svarat = true;
      $('#svarText').textContent = D.rattSvar(f) + ' ' + f.forkl;
      tala(FRASER.fel2);
      window.skolappar?.event('hint');
      document.querySelectorAll('.atg').forEach((x) => {
        if (x.dataset.k === f.ratt) x.classList.add('ratt', 'puls');
        x.disabled = true;
      });
      setTimeout(() => tala(D.rattSvar(f)), 1400);
      $('#nastarad').hidden = false;
      $('#nasta').hidden = false;
    }
  }
  ritaHud();
}

function nasta() {
  S.i += 1;
  if (S.i >= S.upp.length) { ruta(); return; }
  ritaUppgift();
  window.skolappar?.event('round_start');
}

function ruta() {
  const sista = S.niva === 3;
  const st = S.stjarnor[S.niva - 1];
  $('#rutaText').textContent = sista ? FRASER.klar : FRASER.klarniva;
  $('#rutaSiffra').textContent = st + ' av ' + S.upp.length + ' stjärnor';
  $('#rutaKnapp').setAttribute('aria-label', sista ? 'Spela igen' : 'Nästa nivå');
  $('#rutaKnapp').textContent = sista ? '↻' : '▶';
  $('#ruta').hidden = false;
  $('#rutaKnapp').dataset.nasta = sista ? '1' : String(S.niva + 1);
  tala(sista ? FRASER.klar : FRASER.klarniva);
}

$('#atgard').addEventListener('click', (e) => {
  const b = e.target.closest('.atg');
  if (b) svara(b.dataset.k);
});
$('#nasta').addEventListener('click', nasta);
$('#rutaKnapp').addEventListener('click', () => {
  const t = $('#rutaKnapp').dataset.nasta;
  startaNiva(t === '1' ? 1 : Number(t));
  window.skolappar?.event('round_start');
});
$('#nivaKnapp').addEventListener('click', () => {
  startaNiva(S.niva === 3 ? 1 : S.niva + 1);
});
$('#ljud').addEventListener('click', () => {
  S.ljud = !S.ljud;
  $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
  $('#ljud').setAttribute('aria-pressed', String(S.ljud));
  if (!S.ljud) { window.__rostStopp && window.__rostStopp(); window.skolappar?.event('sound_off'); }
});

$('#spela').addEventListener('click', () => {
  tala(FRASER.start);
  startaNiva(1);
  window.skolappar?.event('round_start');
});

window.__kemilada = { S, startaNiva, svara, nasta, ritaUppgift, ruta, scenHtml };
})();
