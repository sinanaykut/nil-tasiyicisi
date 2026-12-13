// A full hold must never consume the route choice before confirmation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../../src/ui/06-voyage.txt'), 'utf8');
const entry = source.slice(source.indexOf('  function diveStop('), source.indexOf('  function playScene('));
for (const t of ['wreck', 'treasure', 'calm']) {
  for (const room of [0, 1]) {
    const button = {}, calls = [];
    const ctx = {
      VG: { picks: [], layers: [[{ t }]] }, S: {}, freeCap: () => room,
      reachable: () => true, play() {}, SCENE_NODES: [t], DZ_SCENE: {},
      playScene: (...args) => calls.push(args), $: () => button,
      openSheet(html, lock, name) {
        assert.match(html, /Ambar dolu/);
        assert.match(html, /data-close/);
        ctx.sheetName = name;
      },
      closeSheet() { ctx.sheetName = ''; }
    };
    vm.runInNewContext(entry, ctx);
    ctx.chooseNode(0, 0);
    if (room === 0 && t !== 'calm') {
      assert.equal(ctx.VG.picks.length, 0);
      assert.equal(calls.length, 0);
      ctx.closeSheet();
      ctx.chooseNode(0, 0);
      button.onclick();
      button.onclick();
    }
    assert.deepEqual(calls, [[t === 'calm' ? t : 'dive', t]]);
    assert.equal(ctx.VG.picks[0], 0);
  }
}
console.log('OK: dive capacity, cancellation and single entry');
