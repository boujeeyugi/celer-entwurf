/* Celer demo, vanilla JS, no libraries, works from file://.
   PROJECTS and CLUSTERS are SAMPLE DATA. Replace both with Celer's real list. */
const PROJECTS = [
  // ort, land, kWp, kWh, dach, monat, jahr, gebäude, nachgerüstet, foto
  ['Mahlsdorf','Berlin','9,8',10,'Betonziegeldach','Oktober',2026,'Einfamilienhaus',0,'ref-mahlsdorf'],
  ['Hoppegarten','Brandenburg','12,4',15,'Betonziegeldach','September',2026,'Einfamilienhaus',0,'ref-hoppegarten'],
  ['Hohenschönhausen','Berlin','7,2',5,'Betonziegeldach','September',2026,'Reihenhaus',0,'ref-hsh'],
  ['Kaulsdorf','Berlin','8,1',10,'Biberschwanzdach','August',2026,'Einfamilienhaus',1,'ref-speicher'],
  ['Neuenhagen','Brandenburg','10,1',10,'Metalldach','August',2026,'Einfamilienhaus',0,'ref-neuenhagen'],
  ['Biesdorf','Berlin','6,0',5,'Flachdach, Ost-West','Juli',2026,'Bungalow',0,'ref-biesdorf'],
  ['Köpenick','Berlin','11,0',10,'Biberschwanzdach','Juli',2026,'Doppelhaushälfte',0,'ref-terrasse'],
  ['Bernau','Brandenburg','13,2',15,'Metalldach','Juni',2026,'Einfamilienhaus',0,'ref-metall'],
  ['Marzahn','Berlin','5,3',5,'Flachdach','Juni',2026,'Reihenhaus',0,'ref-flachdach'],
  ['Pankow','Berlin','9,2',10,'Betonziegeldach','Mai',2026,'Einfamilienhaus',1,'ref-speicher'],
  ['Ahrensfelde','Brandenburg','10,6',10,'Betonziegeldach','Mai',2026,'Einfamilienhaus',0,'ref-hsh'],
  ['Strausberg','Brandenburg','14,1',15,'Metalldach','April',2026,'Einfamilienhaus',0,'ref-metall'],
  ['Karlshorst','Berlin','6,6',5,'Biberschwanzdach','April',2026,'Doppelhaushälfte',0,'ref-terrasse'],
  ['Weißensee','Berlin','7,9',10,'Flachdach','März',2026,'Mehrfamilienhaus',0,'ref-flachdach'],
  ['Mahlsdorf','Berlin','8,4',10,'Biberschwanzdach','März',2026,'Einfamilienhaus',1,'ref-speicher'],
  ['Reinickendorf','Berlin','9,7',10,'Betonziegeldach','November',2025,'Einfamilienhaus',0,'ref-hsh'],
  ['Falkensee','Brandenburg','10,1',10,'Betonziegeldach','Oktober',2025,'Einfamilienhaus',0,'ref-hoppegarten'],
  ['Werneuchen','Brandenburg','12,8',15,'Metalldach','September',2025,'Einfamilienhaus',0,'ref-metall'],
  ['Potsdam','Brandenburg','8,8',10,'Biberschwanzdach','August',2025,'Doppelhaushälfte',0,'ref-terrasse'],
  ['Köpenick','Berlin','7,5',5,'Flachdach, Ost-West','Juli',2025,'Bungalow',0,'ref-biesdorf'],
  ['Hoppegarten','Brandenburg','9,9',10,'Betonziegeldach','Juni',2025,'Einfamilienhaus',1,'ref-speicher'],
  ['Kaulsdorf','Berlin','10,3',10,'Betonziegeldach','Mai',2025,'Einfamilienhaus',0,'ref-mahlsdorf'],
  ['Neuenhagen','Brandenburg','11,4',10,'Biberschwanzdach','April',2025,'Einfamilienhaus',0,'ref-terrasse'],
  ['Biesdorf','Berlin','6,2',5,'Betonziegeldach','März',2025,'Reihenhaus',1,'ref-speicher']
];
// ort, land, lon, lat, Anlagen gesamt, davon nachgerüstet
const CLUSTERS = [['Mahlsdorf','Berlin',13.615,52.502,16,4],['Kaulsdorf','Berlin',13.578,52.492,12,3],['Biesdorf','Berlin',13.55,52.516,9,2],['Marzahn','Berlin',13.572,52.546,6,0],['Hohenschönhausen','Berlin',13.522,52.585,4,0],['Karlshorst','Berlin',13.523,52.478,5,0],['Pankow','Berlin',13.42,52.6,7,2],['Weißensee','Berlin',13.452,52.563,5,0],['Köpenick','Berlin',13.6,52.435,10,0],['Reinickendorf','Berlin',13.29,52.6,4,0],['Hoppegarten','Brandenburg',13.672,52.508,10,2],['Neuenhagen','Brandenburg',13.715,52.545,9,0],['Ahrensfelde','Brandenburg',13.59,52.583,4,0],['Bernau','Brandenburg',13.585,52.685,7,0],['Strausberg','Brandenburg',13.88,52.555,6,0],['Werneuchen','Brandenburg',13.735,52.633,3,0],['Falkensee','Brandenburg',13.06,52.58,4,0],['Potsdam','Brandenburg',13.06,52.4,3,0]];
// PLZ prefix → centre (lon, lat)
const PLZ = {13057:[13.54,52.57],101:[13.39,52.525],102:[13.43,52.52],103:[13.49,52.505],104:[13.42,52.54],105:[13.34,52.527],106:[13.32,52.505],107:[13.32,52.49],108:[13.36,52.49],109:[13.41,52.5],120:[13.43,52.47],121:[13.35,52.45],122:[13.33,52.44],123:[13.43,52.42],124:[13.55,52.43],125:[13.6,52.445],126:[13.595,52.515],130:[13.5,52.56],131:[13.42,52.6],133:[13.36,52.56],134:[13.31,52.59],135:[13.19,52.54],140:[13.28,52.5],141:[13.25,52.435],144:[13.06,52.4],145:[13.15,52.39],146:[13.06,52.58],153:[13.78,52.54],155:[13.95,52.4],157:[13.6,52.34],158:[13.5,52.32],163:[13.6,52.67],165:[13.28,52.7]};

const CelerQuiz = (() => {
  const ic = (n, c = '') => `<svg class="ic ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const big = n => `<svg class="q-ill" aria-hidden="true"><use href="#q-${n}"/></svg>`;
  const STEPS = {
    1: { t: 'Was planen Sie?', g: [{ k: 'plan', ly: 'tile', o: [['Solaranlage mit Speicher', 'pv-sp'], ['Solaranlage ohne Speicher', 'pv'], ['Speicher nachrüsten', 'sp-plus'], ['Service oder Reparatur', 'service']] }] },
    2: { t: 'Ihr Gebäude', g: [{ k: 'haus', ly: 'tile', o: [['Einfamilienhaus', 'efh'], ['Doppelhaushälfte / Reihenhaus', 'dhh'], ['Mehrfamilienhaus', 'mfh'], ['Gewerbe', 'gewerbe']] }, { k: 'eigen', q: 'Sind Sie Eigentümer?', ly: 'chip', o: [['Ja'], ['Nein'], ['Eigentümergemeinschaft']] }] },
    3: { t: 'Welche Dachform?', g: [{ k: 'dach', ly: 'tile', o: [['Satteldach', 'satteldach'], ['Walmdach', 'walmdach'], ['Flachdach', 'flachdach'], ['Pultdach', 'pultdach'], ['Weiß ich nicht', 'frage', 'Klären wir vor Ort']] }] },
    4: { t: 'Wie viele Personen leben im Haushalt?', g: [{ k: 'pers', ly: 'tile', o: [['1–2 Personen', 'p2', 'ca. 2.500 kWh'], ['3 Personen', 'p3', 'ca. 3.500 kWh'], ['4 Personen', 'p4', 'ca. 4.500 kWh'], ['5 und mehr', 'p5', 'über 5.000 kWh'], ['Verbrauch selbst eingeben', 'kwh']] }, { k: 'gross', q: 'Großverbraucher', ly: 'chip', multi: 1, opt: 1, o: [['E-Auto'], ['Wärmepumpe'], ['Pool / Sauna']] }] },
    5: { t: 'Was soll dazu?', s: 'Mehrere Antworten möglich', g: [{ k: 'extra', ly: 'tile', multi: 1, o: [['Speicher', 'speicher'], ['Wallbox', 'wallbox'], ['Notstrom', 'notstrom'], ['Wärmepumpe später', 'wp'], ['Dynamischer Stromtarif', 'tarif'], ['Nichts davon', 'nichts']] }] },
    6: { t: 'Was ist Ihnen am wichtigsten?', g: [{ k: 'prio', ly: 'tile', o: [['Stromkosten senken', 'kosten'], ['Unabhängigkeit', 'unabh'], ['Klimaschutz', 'klima'], ['Wert der Immobilie', 'wert']] }, { k: 'start', q: 'Wann möchten Sie starten?', ly: 'chip', o: [['So schnell wie möglich'], ['In 1–3 Monaten'], ['In 3–6 Monaten'], ['Ich informiere mich erst']] }] },
    7: { t: 'Wohin dürfen wir Ihr Angebot schicken?' }
  };
  const SAMPLE = { plan: 'Solaranlage mit Speicher', haus: 'Einfamilienhaus', eigen: 'Ja', dach: 'Satteldach', pers: '4 Personen', gross: ['E-Auto'], extra: ['Speicher', 'Wallbox'], prio: 'Unabhängigkeit', start: 'In 1–3 Monaten', name: 'Katrin', tel: '0170 123 45 67', mail: 'katrin.m@beispiel.de', plz: '13057' };
  const path = d => d.plan === 'Service oder Reparatur' ? [1, 2, 7] : [1, 2, 3, 4, 5, 6, 7];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plzIn = p => /^\d{5}$/.test(p || '') && !!(PLZ[p] || PLZ[p.slice(0, 3)]);
  const on = (g, d, v) => g.multi ? (d[g.k] || []).includes(v) : d[g.k] === v;
  const group = (g, d, id) => {
    const body = g.o.map(([v, i, sub], n) => {
      const s = on(g, d, v), wide = g.ly === 'tile' && g.o.length % 2 && n === g.o.length - 1;
      return g.ly === 'tile'
        ? `<button type="button" class="tile${s ? ' sel' : ''}${wide ? ' wide' : ''}" data-k="${g.k}" data-v="${v}" aria-pressed="${s}">${big(i)}<span class="tl">${v}${sub ? `<small class="num">${sub}</small>` : ''}</span><span class="chk" aria-hidden="true">${ic('check')}</span></button>`
        : `<button type="button" class="q-chip${s ? ' sel' : ''}" data-k="${g.k}" data-v="${v}" aria-pressed="${s}">${v}</button>`;
    }).join('');
    const own = g.k === 'pers' && d.pers === 'Verbrauch selbst eingeben' ? `<label class="q-own">Jahresverbrauch in kWh<input class="q-in num" data-f="kwh" inputmode="numeric" maxlength="6" value="${esc(d.kwh)}" placeholder="4800"></label>` : '';
    return `<div role="group" aria-label="${g.q || STEPS.t || 'Auswahl'}" class="q-group">${g.q ? `<p class="quiz-q">${g.q}</p>` : ''}<div class="${g.ly === 'tile' ? 'tiles' : 'q-chips'}${g.o.length > 4 && g.ly === 'tile' ? ' many' : ''}">${body}</div>${own}</div>`;
  };
  const field = (f, l, d, type, ac, err, mode) => `<label class="q-field${err ? ' bad' : ''}">${l}<input class="q-in${f === 'plz' || f === 'tel' ? ' num' : ''}" data-f="${f}" type="${type}" autocomplete="${ac}" ${mode ? `inputmode="${mode}"` : ''} ${f === 'plz' ? 'maxlength="5"' : ''} value="${esc(d[f])}" ${err ? 'aria-invalid="true"' : ''}>${err ? `<span class="q-err">${err}</span>` : ''}</label>`;
  const plzLine = p => !/^\d{5}$/.test(p || '') ? '' : plzIn(p) ? `<span class="check">${ic('check')}</span><span><b class="num">${p}</b> liegt in unserem Einsatzgebiet</span>` : `<span><b class="num">${p}</b> liegt außerhalb von Berlin und Umland. Rufen Sie uns kurz an: <a class="num" href="tel:+493037151113">030 371 511 13</a></span>`;
  const uploads = d => `<div class="q-ups">${[['camera', 'Foto vom Dach'], ['meter', 'Foto vom Zählerschrank'], ['doc', 'Strom&shy;rechnung']].map(([i, t], n) => `<label class="q-up${(d.up || {})[n] ? ' has' : ''}">${ic((d.up || {})[n] ? 'check' : i)}<span>${(d.up || {})[n] ? 'Ausgewählt' : t}</span><input type="file" accept="image/*,.pdf" data-up="${n}" class="sr-only"></label>`).join('')}</div>`;
  const days = fix => { const r = [], t = fix ? new Date(2026, 11, 14) : new Date(); while (r.length < 5) { t.setDate(t.getDate() + 1); if (t.getDay() % 6) r.push(['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][t.getDay()] + '|' + t.getDate() + '.' + (t.getMonth() + 1) + '.'); } return r; };
  const callTime = fix => { if (fix) return 'heute bis <span class="num">14:35</span> Uhr'; const n = new Date(), h = n.getHours(), w = n.getDay() % 6; if (w && h >= 8 && h < 16) { n.setHours(h + 2); return `heute bis <span class="num">${n.getHours()}:${String(n.getMinutes()).padStart(2, '0')}</span> Uhr`; } return 'am nächsten Werktag ab <span class="num">8</span> Uhr'; };
  const render = (st, o = {}) => {
    const { d, step, err = {} } = st, p = path(d), n = p.indexOf(step) + 1, H = o.h || 'h2', S = STEPS[step];
    if (step === 8) return `<div class="q-done"><span class="q-ok">${ic('check')}</span><${H} class="quiz-title" tabindex="-1">Danke${d.name ? ', ' + esc(d.name) : ''}! Alexander ruft Sie ${callTime(o.fix)} an.</${H}>
<div class="q-who"><span class="avatar">A</span><div><b>Alexander</b><span class="label label-s muted">Projektleitung · 030 371 511 13</span></div></div>
<div class="q-group"><p class="quiz-q">Optional: Das spart Zeit beim Termin</p>${uploads(d)}</div>
<div class="q-group"><p class="quiz-q">Vor-Ort-Termin direkt wählen</p><div class="q-cal">${days(o.fix).map((x, i) => { const [a, b] = x.split('|'), s = (d.tag || (o.fix ? 1 : -1)) === i; return `<button type="button" class="${s ? 'sel' : ''}" data-tag="${i}" aria-pressed="${s}"><span>${a}</span><b>${b}</b></button>`; }).join('')}</div></div>
<p class="quiz-micro">Demo: Es wurden keine Daten gesendet.</p></div>`;
    const head = `<div class="quiz-progress"><div class="row"><span class="label">Schritt ${n} von ${p.length}</span><span class="label">${n === 1 ? 'ca. 2 Min.' : n === p.length ? 'fast fertig' : n > 3 ? 'noch ca. 1 Min.' : 'ca. 2 Min.'}</span></div><div class="steps" style="grid-template-columns:repeat(${p.length},1fr)" aria-hidden="true">${p.map((_, i) => `<i class="${i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}"></i>`).join('')}</div></div>`;
    const title = step === 1 && !o.frame ? `<${H} class="quiz-title" tabindex="-1">Ihr Festpreis-Angebot in 2 Minuten</${H}>` : `<${H} class="quiz-title" tabindex="-1">${S.t}</${H}>`;
    const note = d.note ? `<p class="q-note"><span>${esc(d.note)}</span><button type="button" data-clear aria-label="Auswahl entfernen">${ic('plus')}</button></p>` : '';
    let body;
    if (step === 7) body = `<div class="q-fields">${field('name', 'Vorname', d, 'text', 'given-name', err.name)}${field('plz', 'Postleitzahl', d, 'text', 'postal-code', err.plz, 'numeric')}${field('tel', 'Telefon', d, 'tel', 'tel', err.tel)}${field('mail', 'E-Mail', d, 'email', 'email', err.mail)}</div><p class="q-plz" aria-live="polite">${plzLine(d.plz)}</p><p class="q-person">Ihr fester Ansprechpartner aus Berlin meldet sich, kein Callcenter.</p>`;
    else body = (step === 1 && !o.frame ? `<p class="quiz-q">${S.t}</p>` : '') + (S.s ? `<p class="q-sub">${S.s}</p>` : '') + S.g.map(g => group(g, d)).join('') + (step === 1 && d.detail ? `<div class="q-group"><p class="quiz-q">Dachfoto und Stromrechnung</p>${uploads(d)}<p class="q-sub">Mit Foto und Verbrauch rechnen wir vor dem Rückruf genauer.</p></div>` : '');
    const nav = `<p class="q-err q-err-all" role="alert">${err.all || ''}</p><div class="q-nav${n > 1 ? ' two' : ''}">${n > 1 ? `<button class="btn btn-outline" type="button" data-back aria-label="Zurück">${ic('back')}</button>` : ''}<button class="btn btn-primary" type="submit">${step === 7 ? 'Kostenloses Festpreis-Angebot anfordern' : 'Weiter ' + ic('arrow')}</button></div>`;
    const micro = step === 7 ? '<p class="quiz-micro">Kein Spam, keine Weitergabe an Dritte. <b>Rückruf innerhalb von 2&nbsp;Stunden</b> (Mo–Fr). Es gilt unsere <a href="#datenschutz">Datenschutzerklärung</a>.</p>' : '<p class="quiz-micro">Kostenlos und unverbindlich · <b>Rückruf innerhalb von 2&nbsp;Stunden</b> (Mo–Fr)</p>';
    return head + title + note + body + nav + (o.frame && step !== 7 ? '' : micro) + `<p class="q-chatline">${ic('chat', 'ic-16')}<span>${step > 1 || o.frame ? '<button type="button" data-chat>Lieber im Chat?</button> Der Celer-Assistent füllt die Anfrage mit Ihnen aus. Vor dem Absenden bestätigen Sie alles.' : ''}</span></p>`;
  };
  return { STEPS, SAMPLE, render, path, plzIn, plzLine, ic, big, esc };
})();
if (typeof module !== 'undefined') module.exports = { CelerQuiz, PROJECTS, CLUSTERS };

if (typeof document !== 'undefined') (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const Q = new URLSearchParams(location.search), { ic, big, esc } = CelerQuiz;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = el => el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  const pick = (els, el, a = 'aria-selected') => els.forEach(e => e.setAttribute(a, e === el));
  if (Q.get('lp')) document.body.classList.add('lp-mode');
  if (Q.get('frame')) $$('.cookie-bar, .chat-launcher').forEach(e => e.remove());

  /* ---------- Quiz ---------- */
  const quizzes = $$('[data-quiz]').map(form => {
    const frame = form.dataset.frame, opt = { h: form.dataset.h, frame: !!frame, fix: !!frame };
    const st = { step: 1, d: form.dataset.quiz === 'pre' ? { plan: 'Solaranlage mit Speicher' } : {}, err: {} };
    const box = $('.quiz-body', form);
    const draw = focus => { box.innerHTML = CelerQuiz.render(st, opt); form.dataset.step = st.step; if (focus) { const t = $('.quiz-title', box); t.focus({ preventScroll: true }); const r = form.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight - 120) go(form); } };
    const start = n => { st.d = JSON.parse(JSON.stringify(CelerQuiz.SAMPLE)); st.step = n; opt.fix = true; draw(); };
    const missing = () => { const s = CelerQuiz.STEPS[st.step]; return (s.g || []).some(g => !g.opt && !(g.multi ? (st.d[g.k] || []).length : st.d[g.k])); };
    const move = dir => { const p = CelerQuiz.path(st.d), i = p.indexOf(st.step); st.err = {}; st.step = p[i + dir] || 8; if (st.step === 5 && !st.d.extra && st.d.plan === 'Solaranlage mit Speicher') st.d.extra = ['Speicher']; draw(true); };
    const next = () => {
      const d = st.d, e = {};
      if (st.step === 7) {
        if (!(d.name || '').trim()) e.name = 'Bitte Vornamen eintragen.';
        if (!/^\d{5}$/.test(d.plz || '')) e.plz = 'Bitte 5 Ziffern eintragen.';
        if ((d.tel || '').replace(/\D/g, '').length < 6) e.tel = 'Bitte Telefonnummer prüfen.';
        if (!/^\S+@\S+\.\S{2,}$/.test(d.mail || '')) e.mail = 'Bitte E-Mail-Adresse prüfen.';
        if (Object.keys(e).length) { st.err = e; draw(); $('[aria-invalid]', box).focus(); return; }
      } else if (missing()) { st.err = { all: 'Bitte wählen Sie eine Antwort aus.' }; draw(); $('.tile', box).focus(); return; }
      move(1);
    };
    if (frame) { start(+frame); return null; }
    form.addEventListener('submit', e => { e.preventDefault(); next(); });
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if ('back' in b.dataset) return move(-1);
      if ('chat' in b.dataset) return openChat();
      if ('clear' in b.dataset) { st.d.note = ''; return draw(); }
      if (b.dataset.tag) { st.d.tag = +b.dataset.tag; draw(); $(`[data-tag="${st.d.tag}"]`, box).focus(); return; }
      const { k, v } = b.dataset; if (!k) return;
      const g = CelerQuiz.STEPS[st.step].g.find(x => x.k === k);
      if (g.multi) { let a = st.d[k] || []; a = a.includes(v) ? a.filter(x => x !== v) : v === 'Nichts davon' ? [v] : [...a.filter(x => x !== 'Nichts davon'), v]; st.d[k] = a; } else st.d[k] = v;
      st.err = {}; draw(); const nb = $(`[data-k="${k}"][data-v="${v}"]`, box); if (nb) nb.focus({ preventScroll: true });
      const s = st.step; if (!CelerQuiz.STEPS[s].g.some(x => x.multi) && !missing() && e.detail && !st.d.detail) setTimeout(() => { if (st.step === s) move(1); }, 260);
    });
    box.addEventListener('input', e => { const f = e.target.dataset.f; if (!f) return; if (f === 'plz' || f === 'kwh') e.target.value = e.target.value.replace(/\D/g, ''); st.d[f] = e.target.value; if (f === 'plz') $('.q-plz', box).innerHTML = CelerQuiz.plzLine(st.d.plz); });
    box.addEventListener('change', e => { const n = e.target.dataset.up; if (n == null || !e.target.files.length) return; st.d.up = { ...st.d.up, [n]: e.target.files[0].name }; draw(); });
    draw();
    return { form, st, draw, start };
  }).filter(Boolean);
  const hero = quizzes[0];
  if (hero && +Q.get('step') >= 1 && +Q.get('step') <= 8) hero.start(+Q.get('step'));
  // every "anfragen" link opens the hero quiz with its context
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-ask], [data-detail]'); if (!a || !hero) return; e.preventDefault();
    const d = hero.st.d; if (hero.st.step === 8) hero.st.d = { up: d.up };
    if (a.dataset.ask) hero.st.d.note = a.dataset.ask; if (a.dataset.plan) hero.st.d.plan = a.dataset.plan; if ('detail' in a.dataset) hero.st.d.detail = 1;
    hero.st.step = 1; hero.st.err = {}; hero.draw(); go(innerWidth > 1024 ? $('#anfrage') : hero.form); $('.quiz-title', hero.form).focus({ preventScroll: true }); closeMenus();
  });

  /* ---------- Mega menu ---------- */
  const nav = $('.nav'), tops = nav ? $$('.mi > button', nav) : [];
  let hoverT;
  function closeMenus() { tops.forEach(b => b.setAttribute('aria-expanded', 'false')); if (nav) nav.classList.remove('open'); const b = $('.burger'); if (b) { b.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nav-open'); } }
  const openTop = b => pick(tops, b, 'aria-expanded');
  const desk = () => innerWidth > 1240;
  tops.forEach(b => {
    b.addEventListener('click', e => { const o = b.getAttribute('aria-expanded') === 'true'; if (o && !(desk() && e.detail)) b.setAttribute('aria-expanded', 'false'); else openTop(b); });
    b.parentNode.addEventListener('mouseenter', () => { if (desk()) { clearTimeout(hoverT); openTop(b); } });
    b.parentNode.addEventListener('mouseleave', () => { if (desk()) hoverT = setTimeout(closeMenus, 180); });
    b.parentNode.addEventListener('focusout', e => { if (desk() && e.relatedTarget && !b.parentNode.contains(e.relatedTarget)) b.setAttribute('aria-expanded', 'false'); });
  });
  if (nav) {
    addEventListener('keydown', e => { if (e.key !== 'Escape') return; const o = tops.find(b => b.getAttribute('aria-expanded') === 'true'); const bg = $('.burger'); const was = nav.classList.contains('open'); closeMenus(); closeChat(); if (o && desk()) o.focus(); else if (was) bg.focus(); });
    nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenus(); });
    document.addEventListener('click', e => { if (desk() && !e.target.closest('.nav')) closeMenus(); });
    $('.burger').addEventListener('click', e => { const o = nav.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); document.body.classList.toggle('nav-open', o); });
    if (Q.get('menu')) { if (!desk()) $('.burger').click(); openTop(tops[(+Q.get('menu') || 1) - 1]); }
  }

  /* ---------- Tabs (products, FAQ) ---------- */
  $$('[role=tablist]').forEach(tl => {
    const tabs = $$('[role=tab]', tl);
    const sel = t => tabs.forEach(x => { const s = x === t; x.setAttribute('aria-selected', s); x.tabIndex = s ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !s; });
    tl.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) sel(t); });
    tl.addEventListener('keydown', e => { const i = tabs.indexOf(document.activeElement), n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n == null) return; e.preventDefault(); const t = tabs[(n + tabs.length) % tabs.length]; sel(t); t.focus(); });
    const q = Q.get('tab') && tabs.find(t => t.dataset.tab === Q.get('tab')); if (q) sel(q);
    tl.select = sel;
  });
  $$('[data-opentab]').forEach(a => a.addEventListener('click', () => { const t = $(`[data-tab="${a.dataset.opentab}"]`); t.closest('[role=tablist]').select(t); }));

  /* ---------- System house ---------- */
  const HS = {
    module: ['Module', [['Funktion', 'Strom aus Sonnenlicht'], ['Leistung', '5–15 kWp'], ['Dachformen', 'Ziegel, Metall, Flachdach'], ['Montage', 'eigenes Team']], 'Module ansehen', '#pakete', 'module'],
    wechselrichter: ['Wechselrichter', [['Funktion', 'macht aus Gleichstrom Hausstrom'], ['Bauart', 'Hybrid, für PV und Speicher'], ['Platz', 'Keller oder HWR'], ['App', 'eingerichtet']], 'Wechselrichter ansehen', '#pakete', 'speicher'],
    speicher: ['Speicher', [['Funktion', 'Solarstrom für den Abend'], ['Kapazität', '5–15 kWh'], ['Notstrom', 'optional'], ['Nachrüstbar', 'ja']], 'Speicher nachrüsten', '#speicher'],
    zaehler: ['Zählerschrank', [['Funktion', 'verbindet Anlage, Haus und Netz'], ['Prüfung', 'beim Vor-Ort-Termin'], ['Erneuerung', 'falls nötig, im Festpreis'], ['Anmeldung', 'übernehmen wir']], 'Ablauf ansehen', '#ablauf'],
    wallbox: ['Wallbox', [['Funktion', 'lädt Ihr Auto mit Solarstrom'], ['Ladeleistung', 'bis 22 kW'], ['Im Paket', 'Plus'], ['Nachrüstbar', 'ja']], 'Wallbox ansehen', '#pakete', 'wallbox'],
    waermepumpe: ['Wärmepumpe-ready', [['Status', 'später nachrüstbar'], ['Vorbereitung', 'Zählerschrank und Reserve'], ['Im Paket', 'Plus'], ['Vorteil', 'kein zweiter Umbau']], 'Pakete vergleichen', '#ziel']
  };
  const sys = $('.sys');
  if (sys) {
    const btns = $$('[data-hs]', sys), panel = $('.sys-panel', sys);
    const show = k => { const h = HS[k]; if (!h) return; $$('[data-hs]', sys).forEach(b => b.setAttribute('aria-pressed', b.dataset.hs === k)); panel.innerHTML = `<h3>${h[0]}</h3><dl class="spec">${h[1].map(r => `<div class="spec-row"><dt>${r[0]}</dt><dd class="${/\d/.test(r[1]) ? 'num' : ''}">${r[1]}</dd></div>`).join('')}</dl><a class="link-arrow" href="${h[3]}"${h[4] ? ` data-go="${h[4]}"` : ''}>${h[2]} ${ic('arrow')}</a>`; };
    btns.forEach(b => b.addEventListener('click', () => show(b.dataset.hs)));
    panel.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (a) { const t = $(`[data-tab="${a.dataset.go}"]`); t.closest('[role=tablist]').select(t); } });
    show(HS[Q.get('hotspot')] ? Q.get('hotspot') : 'speicher');
  }

  /* ---------- Situation matrix ---------- */
  const mx = $('.mx');
  if (mx) {
    const rows = $$('tbody tr', mx), rec = $('.mx-rec');
    const sel = r => { const c = +r.dataset.best; rows.forEach(x => { x.classList.toggle('on', x === r); $('button', x).setAttribute('aria-pressed', x === r); }); $$('tr', mx).forEach(t => [...t.children].forEach((d, i) => d.classList.toggle('col', i === c))); const n = $$('thead th', mx)[c].dataset.n; rec.innerHTML = `<p><span class="label">Unsere Empfehlung</span><b>${n}</b><span>${r.dataset.why}</span></p><a class="btn btn-primary" href="#anfrage" data-ask="${n} · ${$('button', r).textContent.trim()}" data-plan="${c === 4 ? 'Speicher nachrüsten' : 'Solaranlage mit Speicher'}">${c === 4 ? 'Speicher-Check anfragen' : 'Dieses Paket anfragen'}</a>`; };
    rows.forEach(r => r.addEventListener('click', () => sel(r)));
    sel(rows[1]);
  }

  /* ---------- Ablauf stepper: click, or scroll progress while in view ---------- */
  const ab = $('.abl');
  if (ab) {
    const li = $$('.abl-st', ab), iso = $('.iso.n', ab), list = $('.abl-list', ab); let cur = 0, lock = 0, inView = false;
    const set = n => { if (n === cur) return; cur = n; li.forEach((l, i) => { l.classList.toggle('on', i + 1 === n); $('button', l).setAttribute('aria-expanded', i + 1 === n); }); iso.dataset.s = n; };
    li.forEach((l, i) => $('button', l).addEventListener('click', () => { lock = scrollY + 1; set(i + 1); }));
    const forced = +Q.get('ablauf'); set(forced >= 1 && forced <= 5 ? forced : 2);
    if (!forced) {
      new IntersectionObserver(e => { inView = e[0].isIntersecting; }, { rootMargin: '-15% 0px -25% 0px' }).observe(list);
      addEventListener('scroll', () => { if (!inView || (lock && Math.abs(scrollY + 1 - lock) < 220)) return; lock = 0; const r = list.getBoundingClientRect(), a = innerHeight * .7, b = -r.height * .25; set(Math.min(5, Math.max(1, 1 + Math.floor((a - r.top) / (a - b) * 5)))); }, { passive: true });
    }
  }

  /* ---------- Scroll rows ---------- */
  $$('[data-row]').forEach(w => {
    const r = $('.row-x', w), [p, n] = $$('.row-btn', w);
    const upd = () => { const m = r.scrollWidth - r.clientWidth; w.classList.toggle('fits', m < 4); p.disabled = r.scrollLeft < 4; n.disabled = r.scrollLeft > m - 4; };
    const by = s => r.scrollBy({ left: s * r.clientWidth * .8, behavior: calm ? 'auto' : 'smooth' });
    p.addEventListener('click', () => by(-1)); n.addEventListener('click', () => by(1)); r.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd(); w.upd = upd;
  });
  $$('[data-load]').forEach(b => b.addEventListener('click', () => { $('.rev-note').textContent = 'In der Demo laden wir nichts von Google. Auf der Live-Seite erscheinen hier nach Ihrer Zustimmung alle Bewertungen.'; b.remove(); }));

  /* ---------- Referenzen ---------- */
  const ref = $('.refm');
  if (ref) {
    const svg = $('.rmap', ref), X = (lo, la) => [(lo - 12.98) * 813.6, (52.75 - la) * 1334.4];
    const dots = $('.rmap-dots', ref), view = $('.rp-view', ref), list = $('.rl-list', ref), msg = $('.rs-msg', ref), inp = $('#rs-plz'), chips = $$('[data-f]', ref);
    let f = 'alle', set = [], cur = 0;
    const cnt = c => f === 'retro' ? c[5] : f === 'alle' || f === c[1] ? c[4] : 0;
    const show = (i, scroll) => {
      cur = (i + set.length) % set.length; const p = PROJECTS[set[cur]];
      view.innerHTML = `<div class="rp-ph"><img src="assets/img/${p[9]}.jpg" alt="Beispielfoto: ${p[4]}" width="800" height="600"><span class="demo-mark">Beispieldaten</span><span class="rp-tag label label-s">${p[8] ? 'Speicher nachgerüstet' : p[2] + ' kWp'}</span></div><div class="rp-tx"><h3>${p[0]} <span>${p[1]}</span></h3><dl class="spec"><div class="spec-row"><dt>Leistung</dt><dd class="num">${p[2]} kWp · ${p[3]} kWh</dd></div><div class="spec-row"><dt>Dach</dt><dd>${p[4]}</dd></div><div class="spec-row"><dt>Fertig</dt><dd>${p[5]} <span class="num">${p[6]}</span></dd></div><div class="spec-row"><dt>Gebäude</dt><dd>${p[7]}</dd></div></dl></div>`;
      $('.rp-n', ref).textContent = `${cur + 1} / ${set.length}`;
      $('.rp-ask', ref).dataset.ask = `Ähnlich wie ${p[0]}, ${p[2]} kWp`; $('.rp-ask', ref).dataset.plan = p[8] ? 'Speicher nachrüsten' : 'Solaranlage mit Speicher';
      $$('g', dots).forEach(g => { const s = g.dataset.o === p[0]; g.classList.toggle('on', s); g.setAttribute('aria-pressed', s); });
      $$('button', list).forEach((b, n) => { b.setAttribute('aria-pressed', n === cur); if (n === cur && scroll) { const l = list; l.scrollTo({ left: b.offsetLeft - l.offsetLeft - 80, behavior: calm ? 'auto' : 'smooth' }); } });
    };
    const apply = () => {
      set = PROJECTS.map((p, i) => i).filter(i => { const p = PROJECTS[i]; return f === 'alle' || (f === 'retro' ? p[8] : p[1] === f); });
      dots.innerHTML = CLUSTERS.filter(cnt).map(c => { const [x, y] = X(c[2], c[3]), n = cnt(c), r = 11 + Math.sqrt(n) * 1.9; return `<g role="button" tabindex="0" data-o="${c[0]}" aria-label="${c[0]}: ${n} Anlagen" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="hit" r="22"/><circle r="${r.toFixed(1)}"/><text y="4.5" text-anchor="middle">${n}</text></g>`; }).join('');
      list.innerHTML = set.map((i, n) => { const p = PROJECTS[i]; return `<button type="button"><img src="assets/img/${p[9]}.jpg" alt="" width="200" height="150" loading="lazy"><b><span class="num">${String(n + 1).padStart(2, '0')}</span> ${p[0]}</b><span class="num">${p[2]} kWp · ${p[6]}</span><span>${p[4].replace('dach', '').replace(/^Flach/, 'Flachdach')}</span></button>`; }).join('');
      const tot = CLUSTERS.reduce((a, c) => a + cnt(c), 0); $('.rs-n', ref).textContent = f === 'alle' ? '120+' : tot;
      show(0); const w = list.closest('[data-row]'); if (w.upd) w.upd();
    };
    const dotPick = g => { let i = set.findIndex(x => PROJECTS[x][0] === g.dataset.o); if (i >= 0) { const o = g.dataset.o; show(i, true); const n = $(`[data-o="${o}"]`, dots); if (n) n.focus({ preventScroll: true }); } };
    dots.addEventListener('click', e => { const g = e.target.closest('g[data-o]'); if (g) dotPick(g); });
    dots.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dotPick(e.target); } });
    chips.forEach(c => c.addEventListener('click', () => { f = c.dataset.f; pick(chips, c, 'aria-pressed'); apply(); }));
    list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show($$('button', list).indexOf(b)); });
    $('.rp-prev', ref).addEventListener('click', () => show(cur - 1, true)); $('.rp-next', ref).addEventListener('click', () => show(cur + 1, true));
    const search = () => {
      const v = inp.value, ring = $('.rmap-ring', ref); ring.innerHTML = '';
      if (!/^\d{5}$/.test(v)) { msg.textContent = 'Bitte geben Sie eine Postleitzahl mit 5 Ziffern ein.'; return; }
      const c = PLZ[v] || PLZ[v.slice(0, 3)];
      if (!c) { msg.innerHTML = `<b class="num">${v}</b>: außerhalb unseres Gebiets. Rufen Sie uns an, wir nennen Ihnen gern einen Partnerbetrieb.`; return; }
      const km = k => Math.hypot((k[2] - c[0]) * 67.8, (k[3] - c[1]) * 111.2), near = CLUSTERS.filter(k => km(k) <= 5), n = near.reduce((a, k) => a + k[4], 0), [x, y] = X(...c);
      ring.innerHTML = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="60"/>`;
      msg.innerHTML = `<b class="num">${v}</b>: Wir sind in Ihrer Nähe. ` + (n ? `<b class="num">${n}</b> Anlagen im Umkreis von <span class="num">5 km</span>.` : 'Ihre Anlage wäre die erste in direkter Nachbarschaft.');
      if (n) { if (f !== 'alle') { f = 'alle'; pick(chips, chips[0], 'aria-pressed'); apply(); } near.sort((a, b) => km(a) - km(b)); show(set.findIndex(i => PROJECTS[i][0] === near[0][0]), true); }
    };
    $('.rs-form', ref).addEventListener('submit', e => { e.preventDefault(); search(); });
    const mw = $('.refm-map'); if (mw) mw.scrollLeft = (mw.scrollWidth - mw.clientWidth) * .6;
    apply(); if (Q.get('plz')) { inp.value = Q.get('plz'); search(); }
  }

  /* ---------- Gallery ---------- */
  const gal = $$('.gal button');
  gal.forEach(b => { const o = () => pick(gal, b, 'aria-expanded'); b.addEventListener('click', o); b.addEventListener('mouseenter', () => { if (innerWidth > 900) o(); }); });

  /* ---------- SolarPLUS calculator: 250 € per full kWp, 2–19 kWp, +750 € meter cabinet ---------- */
  const fr = $('.fr');
  if (fr) {
    const kw = $('#fr-kwp'), sp = $('#fr-sp'), zs = $('#fr-zs'), e = n => n.toLocaleString('de-DE') + ' €';
    const calc = () => { const k = +kw.value, a = sp.checked ? k * 250 : 0, b = zs.checked ? 750 : 0; $('.fr-kw', fr).textContent = k + ' kWp'; kw.setAttribute('aria-valuetext', k + ' Kilowatt-Peak'); kw.style.setProperty('--p', (k - 2) / 17 * 100 + '%'); $('.fr-sum', fr).textContent = e(a + b); $('.fr-a', fr).textContent = e(a); $('.fr-b', fr).textContent = e(b); $('.fr-hint', fr).hidden = sp.checked; $('.fr-cta', fr).dataset.ask = a + b ? `SolarPLUS: ${e(a + b)} bei ${k} kWp` : 'Förderung prüfen'; };
    [kw, sp, zs].forEach(x => x.addEventListener('input', calc)); calc();
  }

  /* ---------- Chat path: same questions, summary before sending ---------- */
  const chat = $('.cchat'); let cs, chatFrom;
  const bot = t => `<div class="cb-in">${t}</div>`, me = t => `<div class="cb-me">${esc(t)}</div>`;
  function chatNext() {
    const log = $('.cc-log', chat), ans = $('.cc-ans', chat), order = [[1, 0], [2, 0], [2, 1], [3, 0], [4, 0], [6, 0], [6, 1]].filter(([s]) => CelerQuiz.path(cs.d).includes(s)), q = order[cs.i];
    if (!q) { const d = cs.d; log.innerHTML += bot('Danke. Bitte prüfen Sie Ihre Angaben. Gesendet wird erst, wenn Sie im nächsten Schritt bestätigen.') + `<dl class="spec cc-sum">${[['Vorhaben', d.plan], ['Gebäude', d.haus], ['Eigentümer', d.eigen], ['Dach', d.dach], ['Haushalt', d.pers], ['Priorität', d.prio], ['Start', d.start]].filter(r => r[1]).map(r => `<div class="spec-row"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`; ans.innerHTML = '<button type="button" class="btn btn-primary btn-block" data-fin>Angaben prüfen und absenden</button>'; }
    else { const S = CelerQuiz.STEPS[q[0]], g = S.g[q[1]]; log.innerHTML += bot(g.q || S.t); ans.innerHTML = g.o.filter(o => o[1] !== 'kwh').map(o => `<button type="button" class="q-chip" data-k="${g.k}" data-v="${o[0]}">${o[0]}</button>`).join(''); }
    log.scrollTop = 1e6; const b = $('button', ans); if (b) b.focus({ preventScroll: true });
  }
  function openChat() { if (!chat) return; chatFrom = document.activeElement; chat.hidden = false; if (!cs) { cs = { i: 0, d: {} }; $('.cc-log', chat).innerHTML = bot('Guten Tag, ich bin der Celer-Assistent, eine KI. Ich fülle die Anfrage mit Ihnen aus.'); chatNext(); } else { const b = $('.cc-ans button', chat); if (b) b.focus(); } }
  function closeChat() { if (chat && !chat.hidden) { chat.hidden = true; if (chatFrom && chatFrom.isConnected) chatFrom.focus({ preventScroll: true }); } }
  if (chat) {
    $('.cc-x', chat).addEventListener('click', closeChat);
    $('.cc-ans', chat).addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !cs) return; if ('fin' in b.dataset) { Object.assign(hero.st.d, cs.d); hero.st.step = 7; hero.st.err = {}; cs = null; chat.hidden = true; hero.draw(); go(hero.form); $('.quiz-title', hero.form).focus({ preventScroll: true }); return; } cs.d[b.dataset.k] = b.dataset.v; cs.i++; $('.cc-log', chat).innerHTML += me(b.dataset.v); chatNext(); });
  }
  $$('[data-openchat]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openChat(); }));

  /* ---------- Cookie bar, launcher ---------- */
  $$('.cookie-bar button').forEach(b => b.addEventListener('click', () => b.closest('.cookie-bar').remove()));
  const cl = $('.chat-launcher'), hs = $('.hero');
  if (cl && hs) new IntersectionObserver(e => cl.classList.toggle('show', !e[0].isIntersecting)).observe(hs);
})();
