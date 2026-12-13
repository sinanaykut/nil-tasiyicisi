// Build the real Three.js scene without a GPU; inspect animation, shared-canvas
// ownership and resource disposal. Run: node tools/qa/test-desert49.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const THREE = require('../../site/three.min.js');
const source = fs.readFileSync(path.join(__dirname, '../../src/desert49.txt'), 'utf8');
function harness() {
  const queue = new Map(), hosts = new Map(); let id = 0, pref = true, claims = 0, releases = 0, renders = 0, scene;
  const classes = () => { const s = new Set(); return { add:x => s.add(x), remove:x => s.delete(x), contains:x => s.has(x) }; };
  const cv = { classList:classes() };
  const host = name => { const el = { isConnected:true, clientWidth:412, clientHeight:240, classList:classes(), appendChild() {} }; hosts.set(name, el); return el; };
  host('dz48'); const panorama = host('dzpan'), stage = host('dzss');
  hosts.set('pcar', { offsetWidth:240, offsetHeight:40, offsetLeft:16, offsetTop:120, dataset:{ lane:'1' }, classList:classes() });
  let ratio;
  const renderer = { setPixelRatio(x) { ratio = x; }, setSize() {}, setClearColor() {}, render(s) { scene = s; renders++; } };
  const X = { T:() => THREE, GLS:{ cv }, glsClaim(owner) { claims++; owner.mount(cv); return renderer; }, glsRelease() { releases++; } };
  const K = { donkeys:3, dk:[2, 2, 1] };
  const context = vm.createContext({
    console, Float32Array, Set, Map, Math, performance:{ now:() => 0 },
    V3:{ _x:X, pref:() => pref, load:() => Promise.resolve(true) },
    VG:{ dz:true, plan:{ seed:42 }, tod:'day', dzStage:'walk' }, phase:'sea', DZS:null, reduce:false,
    DK_COL:['#A28F7B', '#7F6C5C', '#B4A18A'], dzK:() => K,
    vRng:seed => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296),
    window:{ devicePixelRatio:2 }, document:{ hidden:false, getElementById:n => hosts.get(n) || null },
    $:q => q === '#voy' ? { hidden:false } : null,
    requestAnimationFrame:fn => { queue.set(++id, fn); return id; }, cancelAnimationFrame:n => queue.delete(n)
  });
  vm.runInContext(source + '\nthis.view = DZ3;', context);
  const frame = now => { const tasks = [...queue.values()]; queue.clear(); tasks.forEach(fn => fn(now)); };
  return { context, view:context.view, panorama, stage, K, cv, frame, pref:v => { pref = v; }, info:() => ({ ratio, claims, releases, renders, scene, queued:queue.size }) };
}
(async () => {
  const h = harness(); h.view.start(); await Promise.resolve(); await Promise.resolve(); h.frame(50);
  assert.equal(h.info().renders, 1, 'real scene renders through the supplied shared renderer');
  assert.equal(h.info().claims, 1);
  assert.ok(h.panorama.classList.contains('dz3-ready'));
  const scene = h.info().scene, caravan = scene.getObjectByName('dz3-caravan');
  assert.ok(caravan && caravan.children.length >= 4, 'packed animals and guide are real 3D objects');
  let meshes = 0; const tracked = new Set(); let disposed = 0;
  scene.traverse(o => { if (o.isMesh) meshes++; if (o.geometry && !tracked.has(o.geometry)) { tracked.add(o.geometry); o.geometry.addEventListener('dispose', () => disposed++); } });
  assert.ok(meshes > 20 && meshes < 220, 'rigid scenery is batched to limit draw calls: ' + meshes);
  h.context.DZS = { kind:'dunes', done:false }; h.frame(100);
  assert.ok(h.stage.classList.contains('dz3-ready'), 'the same canvas moves into the active scene');
  assert.equal(h.panorama.classList.contains('dz3-ready'), false);
  assert.ok(Number.isFinite(caravan.position.z) && caravan.scale.x > 0, '3D caravan follows the existing hit target');
  h.context.DZS.done = true; h.frame(145);
  assert.ok(h.stage.classList.contains('dz3-ready'), 'retain 3D while the result text is visible');
  h.context.DZS = { kind:'raid', combat:true, done:false }; h.frame(150);
  assert.equal(h.stage.classList.contains('dz3-ready'), false, 'combat releases the desert canvas');
  assert.ok(h.info().releases > 0);
  h.context.DZS = null; h.context.VG.tod = 'night'; h.context.VG.dzStage = 'camp'; h.frame(200);
  assert.ok(h.panorama.classList.contains('dz3-ready'));
  h.view.stop();
  assert.equal(h.view.active(), false); assert.equal(h.info().queued, 0);
  assert.equal(disposed, tracked.size, 'all visible GPU geometry is disposed');
  assert.equal(h.panorama.classList.contains('dz3-ready'), false, 'SVG fallback is restored on disposal');
  const road = harness(), buttons = Array.from({ length:3 }, () => ({ style:{ setProperty(k, v) { this[k] = v; } } }));
  road.stage.querySelectorAll = () => buttons;
  road.stage.clientWidth = 372; road.stage.clientHeight = 554;
  road.view.start(); await Promise.resolve(); await Promise.resolve();
  const z = road.context.DZS = { kind:'dunes', laneVal:0, pathWidth:372, front:171, ev:[{ center:260, lane:0, kind:'soft' }] };
  road.frame(100);
  const car = road.info().scene.getObjectByName('dz3-caravan');
  assert.ok(car.position.z < 0, 'first frame starts in the selected lane');
  assert.ok(Math.abs((car.position.x + 7.1 * car.scale.x) / 16 + 0.5 - z.front / z.pathWidth) < 1e-6, 'guide aligns with collision front');
  assert.ok(road.info().ratio ** 2 * 372 * 554 <= 360001);
  z.laneVal = 1;
  for (let i = 2; i <= 10; i++) road.frame(i * 100);
  assert.ok(car.position.z > 0 && road.info().ratio <= 1, 'sustained slow frames lower resolution without losing lane changes');
  road.context.DZS = { kind:'canyon', canyon:{ n:3, safe:1 } }; road.frame(1050);
  const x = i => parseFloat(buttons[i].style['--tx']);
  assert.ok(x(0) < x(1) && x(1) === 50 && x(1) < x(2), 'ledge targets follow the camera');
  road.context.DZS = { kind:'mirage', mirage:{ real:1 } }; road.frame(1100);
  const left = x(0);
  road.stage.clientWidth = 900; road.stage.clientHeight = 300; road.frame(1150);
  assert.ok(x(0) > left && x(1) === 50 && road.view.active(), 'mirage hit areas reproject after rotation');
  for (let i = 1; i <= 8; i++) road.frame(1150 + i * 150);
  assert.ok(road.view.active(), 'never change style mid-interaction');
  road.context.DZS = null; road.frame(2400);
  assert.equal(road.view.active(), false, 'unplayable GPU falls back at a scene boundary');
  road.view.start(); await Promise.resolve();
  assert.equal(road.info().queued, 0, 'stay in SVG for the rest of this voyage');
  const logic = fs.readFileSync(path.join(__dirname, '../../src/desert48.txt'), 'utf8');
  const advance = vm.runInNewContext(logic.slice(logic.indexOf('function dzAdvance'), logic.indexOf('function dzPath')) + '\ndzAdvance');
  const clock = { t0:0, tNow:0 };
  advance(clock, 16); advance(clock, 5016);
  assert.ok(Math.abs(clock.tNow - 0.116) < 1e-6, 'a stalled frame cannot consume a whole warning');
  const off = harness(); off.pref(false); off.view.start(); await Promise.resolve();
  assert.equal(off.info().claims, 0, '3D off keeps the SVG fallback and never claims WebGL');
  const pending = harness(); pending.view.start(); pending.view.stop(); await Promise.resolve(); await Promise.resolve();
  assert.equal(pending.info().queued, 0, 'an abandoned async load cannot resurrect the scene');
  console.log('ALL OK: desert Three scene, shared renderer, scene targets and disposal');
})().catch(e => { console.error(e); process.exitCode = 1; });
