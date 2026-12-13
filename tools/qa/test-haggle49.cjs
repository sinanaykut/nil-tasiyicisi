const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../../src/haggle28.txt'), 'utf8');
const ctx = vm.createContext({});
vm.runInContext(source + '\nthis.api = { hgNew, hgStep, hgPick };', ctx);
for (const side of ['buy','sell']) for (let seed=1;seed<=20;seed++) {
  const s = ctx.api.hgNew({ seed, side, ci:seed%8 });
  assert.equal(s.log.length,0);
  assert.equal(ctx.api.hgStep(s,'offer',99),null);
  assert.equal(s.log.length,0,'invalid requests do not add misleading history');
  let out = ctx.api.hgStep(s,'offer',1);
  assert.ok(out); assert.equal(s.log[0].act,'offer'); assert.equal(s.log[0].asked,.12);
  assert.equal(s.log[0].price,s.cur,'history records the actual counteroffer');
  assert.equal(s.log[0].R,undefined,'history never reveals the hidden reservation price');
  if (!s.fin) ctx.api.hgStep(s,'accept');
  const length = s.log.length;
  ctx.api.hgStep(s,'accept');
  assert.equal(s.log.length,length,'finished deals cannot append another settlement');
}
const { hgNew, hgStep, hgPick } = ctx.api;
for (const side of ['buy', 'sell']) {
  const buy = side === 'buy';
  const strong = { side, day:'calm', seed:18, stock:buy ? 18 : 2, stockFull:10, want:buy ? .75 : 1.5 };
  const weak = { ...strong, stock:buy ? 2 : 18, want:buy ? 1.5 : .75 };
  for (const argument of [0, 1]) {
    const s = hgNew(strong);
    const room = s.R;
    const out = hgStep(s, 'argue', argument);
    assert.equal(out.ev, 'argueYes');
    assert.equal(out.patience, 0);
    assert.equal(s.round, 1);
    assert.equal(s.log[0].argument, argument);
    assert.ok(s.cur > 0 && s.cur <= room);
    assert.equal(hgStep(s, 'argue', 1 - argument), null);

    const t = hgNew(weak);
    assert.equal(hgStep(t, 'argue', 2), null);
    assert.equal(t.round, 0);
    const failed = hgStep(t, 'argue', argument);
    assert.equal(failed.ev, 'argueNo');
    assert.equal(failed.patience, -1);
    assert.equal(t.cur, 0);
  }
  const last = hgNew(strong);
  last.round = last.max - 1;
  assert.equal(hgStep(last, 'argue', 0).last, true);
  assert.equal(hgStep(last, 'argue', 1), null);
  assert.equal(hgStep(last, 'praise'), null);
  assert.equal(hgStep(last, 'accept').ev, 'deal');
}
for (const strategy of ['read', 'cues', 'random', 'greedy', 'timid']) {
  for (let seed = 1; seed <= 200; seed++) {
    const s = hgNew({ seed, ci:seed % 8, side:seed % 2 ? 'buy' : 'sell', stock:seed % 20, want:.75 + (seed % 15) / 20 });
    for (let i = 0; i < 10 && !s.fin; i++) {
      const action = hgPick(s, strategy);
      assert.ok(hgStep(s, ...action), strategy + ' picked an unavailable action');
      assert.ok(s.cur <= s.R && s.R <= .26, 'current price stays within the existing negotiation range');
    }
    assert.ok(s.fin, strategy + ' reaches a terminal action');
  }
}
console.log('ALL OK: haggle history, market arguments, price bounds and terminal actions');
