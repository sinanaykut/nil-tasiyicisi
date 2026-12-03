// Permanent regression checks for procedural artwork, 5th hero/quest, blitz mode,
// JSON save backup/restore, categorized help tabs, I18N toggle, and audio volume prefs.
// Run: node tools/qa/test-art56.cjs (zero external dependencies)
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const slice = (src, from, to) => {
  const i = src.indexOf(from);
  assert.ok(i >= 0, 'section start exists: ' + from);
  if (!to) return src.slice(i);
  const j = src.indexOf(to, i + from.length);
  assert.ok(j > i, 'section end exists: ' + to);
  return src.slice(i, j);
};

// 1. Validate the assembled game script parses cleanly when dist/preview.html exists
const previewPath = path.join(ROOT, 'dist/preview.html');
if (fs.existsSync(previewPath)) {
  const html = fs.readFileSync(previewPath, 'utf8');
  const m = html.match(/<script>([\s\S]*)<\/script>/);
  assert.ok(m && m[1].length > 50000, 'compiled preview.html contains main IIFE script');
  new vm.Script(m[1], { filename: 'dist/preview.html' });
  console.log('  ok   dist/preview.html script syntax compiles cleanly (' + m[1].length + ' chars)');
}

// 2. Art & UI visual generators (baFace, diceHtml, evSceneSVG, VT, questSceneSVG, fig48, townScene, ambushFigure)
const facesSrc = read('src/ui/02-faces.txt');
const portSrc = read('src/ui/01-port-scene.txt');
const voySrc = read('src/ui/06-voyage.txt');
const questSrc = read('src/ui/09-haggle-story-board.txt');
const stopsSrc = read('src/stops48.txt');
const combatSrc = read('src/combat49.txt');
const art27Src = read('src/art27.txt');
const art28Src = read('src/art28.txt');

const artCtx = vm.createContext({
  console, Math, Array, Set, Object, String, Number,
  DESERT_UI: { faceLines: [], mtell: [], favStyle: [], duel: [] }, DUEL_M: [],
  S: { day: 10, days: 30, city: 1, mods: [], crises: [], feat: {}, up: { govde: 0, yelken: 0, kurek: 0, ambar: 0 }, quest: { id: 'obelisk', step: 1 } },
  MERCHANT_NAMES: ['Meret', 'Ptahhotep', 'Nefer', 'Kha', 'Tiye', 'SawwM', 'SiwaM', 'KhargaM'],
  uid: 0,
  vRng: seed => () => (((seed = (seed * 1664525 + 1013904223) >>> 0)) / 4294967296),
  document: { querySelector: () => null },
  openSheet() {}
});

vm.runInContext(
  read('src/core.txt') + '\n' + read('src/v8-merchants.txt') + '\n' + read('src/merch27.txt') + '\n' +
  slice(portSrc, '  /* ================= port scene:', '  /* the merchant, standing') + '\n' +
  slice(facesSrc, '  const FACE0 =', '  /* Hesy, the Ba:') + '\n' +
  art27Src + '\n' + art28Src + '\n' +
  slice(stopsSrc, '  const K48 =', '  const MK48_LOCAL =') + '\n' +
  slice(facesSrc, '  function baFace(', '  /* two bone dice') + '\n' +
  slice(facesSrc, '  function diceHtml(', '  /* ---------- the voyage receipt') + '\n' +
  slice(facesSrc, '  const EV_TILE =', '  function vstrip(') + '\n' +
  slice(voySrc, '  const VT = (() => {', '  /* Sethi\'s green-and-gold boat') + '\n' +
  slice(questSrc, '  function questSceneSVG(', '  function qStory(') + '\n' +
  slice(combatSrc, '  function ambushFigure(', '  let activeAmbushCombat = null;') + '\n' +
  slice(read('src/ui/08-puzzles.txt'), '  function balanceSVG(', '  /* animate the beam') + '\n' +
  read('src/chars40.txt') + '\n' +
  'this.api = { baFace, diceHtml, evSceneSVG, EV_SCENES, VT, questSceneSVG, fig48, mk48Pic, townScene, ambushFigure, ambushFxSVG, balanceSVG, CH40 };',
  artCtx
);

const assertCleanSvg = (svg, label) => {
  assert.ok(typeof svg === 'string' && svg.includes('<svg'), label + ' returns svg markup');
  assert.ok(!/(?:NaN|Infinity|undefined)/.test(svg), label + ' has no NaN/Infinity/undefined');
};

assertCleanSvg(artCtx.api.baFace({ mood: 'happy' }), 'baFace happy');
assertCleanSvg(artCtx.api.baFace({ mood: 'sad' }), 'baFace sad');
assertCleanSvg(artCtx.api.baFace({ mood: 'surprised' }), 'baFace surprised');
for (const win of [true, false]) assertCleanSvg(artCtx.api.diceHtml(win), 'diceHtml(' + win + ')');
for (const kind of artCtx.api.EV_SCENES) assertCleanSvg(artCtx.api.evSceneSVG(kind, { hero: 'khepri' }), 'evSceneSVG(' + kind + ')');
assert.equal(artCtx.api.EV_SCENES.size, 22, 'all 22 event scenes present');
const vtKinds = ['calm', 'rapids', 'storm', 'wreck', 'night', 'market', 'temple', 'boatman', 'treasure', 'canal', 'smugglers', 'checkpoint', 'forgers', 'dunes', 'canyon', 'sstorm', 'oasis', 'mirage', 'ruin', 'tomb', 'fog', 'city', 'dtomb', 'raid'];
vtKinds.forEach(k => assertCleanSvg(artCtx.api.VT.tile(k, 'big'), 'VT.tile(' + k + ')'));
for (const qId of ['kedi', 'ba', 'lapis', 'punt', 'obelisk']) {
  for (const step of [1, 2, 3]) assertCleanSvg(artCtx.api.questSceneSVG(qId, step, qId === 'kedi' && step === 2 ? 'Djedi' : '', step === 3 && qId === 'kedi'), 'questSceneSVG(' + qId + ',' + step + ')');
}
for (let ci = 0; ci < 8; ci++) assertCleanSvg(artCtx.api.townScene(ci, 0, 2), 'townScene(' + ci + ')');
for (const h of ['paneb', 'neferet', 'horemheb', 'sitre', 'khepri']) assertCleanSvg(artCtx.api.ambushFigure(h, false), 'ambushFigure(' + h + ')');
assert.ok(artCtx.api.ambushFigure('neferet', false) !== artCtx.api.ambushFigure('paneb', false), 'female ambush silhouette differs from male silhouette');
assert.ok(artCtx.api.ambushFigure('khepri', false).includes('#EEDBB6'), 'khepri ambush figure includes desert turban');
const hurtFx = artCtx.api.ambushFxSVG('strike', 1);
assert.ok(hurtFx.includes('#C8352A') && !/(?:NaN|Infinity|undefined)/.test(hurtFx), 'ambushFxSVG renders enemy strike hurt slash');
const khSvg = artCtx.api.CH40.svg('h_khepri', { mood: 'happy', frame: 'card' });
assertCleanSvg(khSvg, 'CH40(h_khepri)');
assert.ok(khSvg.includes('stroke="#2BA59A" stroke-width="12.5"') && !khSvg.includes('stroke-width="18"'), 'h_khepri draws single diagonal turquoise sash without duplicate overlap');
assertCleanSvg(artCtx.api.CH40.icon(0, 'happy'), 'CH40.icon merchant 0');
const bsvg1 = artCtx.api.balanceSVG([{ k:'s', n:1 }], [{ k:'w', v:3 }], 0.25);
const bsvg2 = artCtx.api.balanceSVG([{ k:'s', n:1 }], [{ k:'w', v:3 }], -0.25);
assertCleanSvg(bsvg1, 'balanceSVG tilted');
assert.notEqual(bsvg1.match(/id="(bzP\d+)"/)[1], bsvg2.match(/id="(bzP\d+)"/)[1], 'balanceSVG uses unique gradient ids per render');
assert.ok(!/faceRender[\s\S]*openSheet[\s\S]*portrait\(ci/.test(read('src/ui/09-haggle-story-board.txt')), 'faceRender prefers CH40.icon before portrait fallback');
assert.ok(/heroKey[\s\S]*\|khepri\)\$\//.test(read('src/town29.txt')), 'town29 heroKey supports khepri -> h_khepri');
assertCleanSvg('<svg viewBox="0 0 100 100">' + artCtx.api.fig48(40, 80, { mood: 'happy' }) + '</svg>', 'fig48 happy');
assertCleanSvg(artCtx.api.mk48Pic({ night: false, si: 0 }), 'mk48Pic daylight');
assertCleanSvg(artCtx.api.mk48Pic({ night: true, si: 2, torn: true }), 'mk48Pic night torn');
console.log('  ok   all procedural scenes, tiles, quests, towns & khepri ambush render cleanly');

// 3. Gameplay state: 5th hero (khepri), 5th quest (obelisk), blitz 15d mode, JSON export/import, help tabs, I18N
const assemble = read('src/assemble.py');
const pre = assemble.split("pre = '''")[1].split("'''\ncore =")[0].replace('(function () {', '');
const state = read('src/ui/03-state-render.txt').split('/* ================= rendering')[0];
const sheets = read('src/ui/04-feedback-sheets.txt');
const sheetsTop = sheets.slice(0, sheets.indexOf('  function showEnd('));

const store = new Map();
const elements = new Map();
const getEl = q => {
  if (!elements.has(q)) elements.set(q, { hidden: true, className: '', innerHTML: '', textContent: '', value: '', dataset: {}, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, querySelector: () => null, querySelectorAll: () => [], focus() {} });
  return elements.get(q);
};
let lastSheet = '';
const gameCtx = vm.createContext({
  console, Date, JSON, Number, Math, Array, Set, Object, String, RegExp, setTimeout, clearTimeout,
  requestAnimationFrame: () => 1, cancelAnimationFrame() {},
  localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => { store.set(k, String(v)); } },
  window: { matchMedia: () => ({ matches: false }) },
  matchMedia: () => ({ matches: false }),
  toast() {}, play() {}, fmt: n => String(n), mkOn: false, market() {},
  document: { documentElement: { lang: 'tr', dataset: {} }, querySelector: getEl, querySelectorAll: () => [], body: { classList: { add() {}, remove() {}, toggle() {} }, contains: () => true } },
  Snd: { pref: { music: true, sfx: true, mVol: 1, sVol: 0.7 }, info: () => ({ music: true, started: false, ac: 'suspended', auto: true, cur: 'port1', playing: 'menu', mode: 'menu', err: '', tracks: [{ id:'menu', name:'Nil Melodisi', desc:'Ana menü', ready:true, prog:100 }] }), mode() {}, clearSpot() {}, setMusicVol() {}, setSfxVol() {} },
  phase: 'port', renderStage() {},
  Sea: { stop() {}, pause() {} },
  V3: { available: () => false, pref: () => false },
  haptic: { can: false, on: false },
  installHtml: () => '',
  ico: id => '<svg><use href="#' + id + '"/></svg>',
  esc: s => String(s),
  disposeHero3() {}, sheetMotion() {}, stopAmbushCombat() {}, pzClear() {}, clearSel() {}, renderPlate() {}, renderAll() {}, showEnd() {}, placeTutor() {}, repairNag() {},
  shipV: null, tvMap: null, DLG: null, TITLE_LOGO: '', FEAT_ALL: {},
  faceOf: () => '<svg></svg>', portrait: () => '<svg></svg>', trustLv: () => 0, giftOf: () => ({ q: 1, g: 'bugday', from: 'Meret' }),
  recs: () => [], addRec: () => 1, finish: s => s, boatOf: () => ({ cap: 40, name: 'Tekne' }), boatWorth: () => 600,
  slots: []
});

vm.runInContext(
  pre + '\n' + read('src/core.txt') + '\n' + read('src/v8-merchants.txt') + '\n' + state + '\n' +
  sheetsTop + '\n' +
  'this.api = { HEROES, HERO_IDS, newGame, startCaravan, valid, restoreSave, exportSaves, importSaves, save, doSaveSlot, HELP_TABS, showHelp, showTitle, showMusic, showLonca, setLang, setTheme, uiT, KEY, METAK, THEMEK, setS:s => { S = s; } };',
  gameCtx
);

const gapi = gameCtx.api;
assert.ok(gapi.HERO_IDS.includes('khepri'), 'khepri registered in HERO_IDS');
const blitz = gapi.newGame({ hero: 'khepri', blitz: true, arc: 'obelisk' });
assert.equal(blitz.days, 15, 'blitz mode sets 15-day duration');
assert.equal(blitz.mode, 'blitz', 'blitz mode tagged properly');
assert.equal(blitz.quest.id, 'obelisk', 'obelisk story quest attached');
assert.equal(gapi.valid(blitz), true, 'valid() accepts khepri + blitz + obelisk quest');
assert.equal(gapi.startCaravan(blitz, 5, 3).water, 10, 'khepri caravan starts with +2 water skins (siwa base 8 + 2 = 10)');

gapi.setS(blitz);
gapi.save();
gapi.doSaveSlot(1);
const exported = gapi.exportSaves();
const parsed = JSON.parse(exported);
assert.equal(parsed.app, 'nil-kervanci', 'export JSON identifies app');
assert.ok(parsed.auto && parsed.slots[0], 'export JSON captures autosave and slot 1');

store.clear();
const badImport = gapi.importSaves('{"app":"wrong"}');
assert.equal(badImport.ok, false, 'invalid export payload rejected');
const goodImport = gapi.importSaves(exported);
assert.equal(goodImport.ok, true, 'valid export JSON imports successfully');
assert.ok(store.has(gapi.KEY), 'imported JSON restores autosave key');

assert.equal(Object.keys(gapi.HELP_TABS).length, 4, 'help organized into 4 tabs');
for (const tab of Object.keys(gapi.HELP_TABS)) {
  gapi.showHelp('toTitle', tab);
  assert.ok(getEl('#sheet').innerHTML.includes('data-helptab="' + tab + '"'), 'help renders tab ' + tab);
}
gapi.setLang('en');
assert.equal(gapi.uiT('brand', 'Nil Kervancısı'), 'Caravan of the Nile', 'EN chrome dictionary active');
gapi.setLang('tr');
assert.equal(gapi.uiT('brand', 'Nil Kervancısı'), 'Nil Kervancısı', 'TR chrome default restored');
gapi.setTheme('dark');
assert.equal(gameCtx.document.documentElement.dataset.theme, 'dark', 'dark theme sets data-theme="dark"');
assert.equal(store.get(gapi.THEMEK), 'dark', 'dark theme persisted in localStorage');
gapi.setTheme('light');
assert.equal(gameCtx.document.documentElement.dataset.theme, 'light', 'light theme restored cleanly');
gapi.showTitle();
assert.ok(getEl('#sheet').innerHTML.includes('mm-modes') && getEl('#sheet').innerHTML.includes('mm-sec'), 'title splits primary modes and compact secondary grid');
gapi.showMusic('toTitle');
assert.ok(getEl('#sheet').className.includes('wide') && getEl('#sheet').innerHTML.includes('mtogs'), 'music sheet opens wide with compact toggles');
gapi.showLonca('toTitle');
assert.ok(getEl('#sheet').innerHTML.includes('data-loncatab="perks"') && getEl('#sheet').innerHTML.includes('data-loncatab="achs"'), 'guild renders perks/achievements tabs');
const hubSrc = read('src/ui/13-hub-sheets.txt');
assert.ok(hubSrc.includes('data-shiptab') && /openSheet\(s,\s*false,\s*'ship',\s*true\)/.test(hubSrc), 'shipyard opens wide with section tabs');
const fbSrc = read('src/ui/04-feedback-sheets.txt');
assert.ok(fbSrc.includes('data-deftab') && /openSheet\(s,\s*true,\s*'end',\s*true\)/.test(fbSrc), 'defter uses tabs and end summary opens wide');

// 4. Audio volume prefs & clamps in snd.txt
const sndStore = new Map();
const sndCtx = vm.createContext({
  console, Math, Number, String, Array, Object, Set, Uint8Array, Float32Array, Int16Array, Promise,
  setTimeout: () => 1, clearTimeout() {}, setInterval: () => 1,
  document: { addEventListener() {}, hidden: false },
  navigator: { hardwareConcurrency: 4 },
  window: {},
  KEY: 'nil-kervanci-v10', MUS: 'nil-kervanci-music', SFX: 'nil-kervanci-sfx',
  lsGet: k => sndStore.has(k) ? sndStore.get(k) : null,
  lsSet: (k, v) => { sndStore.set(k, String(v)); return true; },
  NilSynth: () => ({}), SndWorkerMain() {},
  CITIES: [{ music: 'port1' }]
});
vm.runInContext(read('src/snd.txt') + '\nthis.Snd = Snd;', sndCtx);
sndCtx.Snd.setMusicVol(0.35);
sndCtx.Snd.setSfxVol(1.8);
assert.equal(sndCtx.Snd.pref.mVol, 0.35, 'music volume saved within bounds');
assert.equal(sndCtx.Snd.pref.sVol, 1, 'sfx volume clamped at 1');
sndCtx.Snd.setMusicVol(-0.4);
assert.equal(sndCtx.Snd.pref.mVol, 0, 'music volume clamped at 0');

console.log('ALL OK: art56, 5th hero/quest, blitz mode, backup export/import, help tabs, I18N & audio volume');
