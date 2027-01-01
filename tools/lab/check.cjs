const { chromium } = require('playwright');
const assert = require('node:assert/strict');
require('./check-gait.cjs');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: ['--enable-unsafe-swiftshader']
  });
  try {
    const page = await browser.newPage({viewport: {width: 412, height: 915}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('http://lab.test/', route => route.fulfill({
      path: path.resolve(__dirname, '../../dist/lab/index.html'),
      contentType: 'text/html; charset=utf-8'
    }));
    await page.goto('http://lab.test/');
    const ready = () => page.waitForFunction(() => document.querySelector('#readout').textContent.includes('FPS'));
    await ready();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 412);
    await page.evaluate(() => {
      document.querySelectorAll('nav button')[1].click();
      for (const [id, value] of Object.entries({full:1, motion0:2, width0:105, mood0:1, shadows:0, quality:0})) {
        const input = document.getElementById(id);
        input.value = value;
        input.dispatchEvent(new Event('input'));
      }
      document.querySelector('#save').click();
    });
    await page.reload();
    await ready();
    assert.equal(await page.inputValue('#full'), '1');
    assert.equal(await page.inputValue('#motion0'), '2');
    assert.equal(await page.inputValue('#width0'), '105');
    assert.equal(await page.inputValue('#mood0'), '1');
    assert.equal(await page.inputValue('#quality'), '0');
    assert.equal(await page.inputValue('#shadows'), '0');
    await page.setViewportSize({width:1100,height:690});
    // Both portrait views must survive switching scenes and retain distinct moods.
    await page.locator('nav button').nth(2).click();
    await page.selectOption('#full', '0');
    await page.selectOption('#motion1', '3');
    assert.equal(await page.inputValue('#full'), '1');
    await page.waitForFunction(() => document.querySelector('#motion1').value === '3');
    await page.selectOption('#motion1', '0');
    await page.selectOption('#mood1', '2');
    await page.locator('nav button').nth(1).click();
    assert.equal(await page.inputValue('#mood0'), '1');
    await page.locator('nav button').nth(2).click();
    assert.equal(await page.inputValue('#motion1'), '0');
    assert.equal(await page.inputValue('#mood1'), '2');
    await page.click('#tour');
    assert.match(await page.textContent('#tour'), /Durdur/);
    await page.click('#reset');
    assert.equal(await page.inputValue('#quality'), '1');
    assert.deepEqual(errors, []);
    console.log('Mobil düzen, kayıt, kamera turu ve sıfırlama geçti.');
  } finally {
    await browser.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
