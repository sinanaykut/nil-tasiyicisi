// Exercise the actual drum judgement, independently of animation speed.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '../../src/sea', file), 'utf8');
const setup = read('01-run-setup.txt'), steer = read('02-run-steer.txt');
const noop = () => {};
const ctx = vm.createContext({
  C:{}, rnd:() => 0, drumFb:noop, tapSnd:noop, padFx:noop, buzz:noop
});
vm.runInContext([
  setup.slice(setup.indexOf('const BOY ='), setup.indexOf('function raceInit(')),
  setup.slice(setup.indexOf('function raceBeat('), setup.indexOf('function drumAt(')),
  steer.slice(steer.indexOf('function raceBoost('), steer.indexOf('function touches(')),
  'this.timing = RT'
].join('\n'), ctx);
const T = ctx.timing;
for (const [delay, grade] of [[0,'p'], [-0.2,'g'], [0.2,'g'], [0.34,'m'], [-0.34,'m']]) {
  const r = { phase:'run', per:T.per, tapB:-9, combo:0, onBeat:0, offBeat:0, perfect:0, best:0 };
  ctx.st = { race:r, parts:[] };
  for (let beat = 1; beat <= 32; beat++) {
    ctx.st.t = beat * T.per + T.lat + delay;
    ctx.raceBoost();
    ctx.raceBoost();
    assert.equal(r.hitQ, grade);
    assert.equal(r.onBeat + r.offBeat, beat);
    assert.equal(r.combo, grade === 'm' ? 0 : beat);
    if (grade !== 'm') {
      const normal = grade === 'p' ? T.pb + Math.min(0.04, (beat - 1) * 0.008) : T.pg;
      assert.ok(Math.abs(ctx.st.boostK - normal - (beat % 4 === 0 ? 0.09 : 0)) < 1e-8);
    }
  }
  r.phase = 'fin';
  ctx.st.t += T.per;
  ctx.raceBoost();
  assert.equal(r.tapB, 32);
}
console.log('OK: timing grades, repeat taps, streaks, power beats and finish');
