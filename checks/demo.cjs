/* Behavior checks for the public browser experience only.
   Run in an environment that has Playwright and Chromium installed. */
const {strict: assert} = require('node:assert');
const fs = require('node:fs/promises');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const start = pathToFileURL(path.join(__dirname, '..', 'docs', 'index.html')).href;

async function check(browser, phone) {
  const context = await browser.newContext({
    viewport:phone ? {width:390,height:844} : {width:1366,height:840},
    hasTouch:phone, isMobile:phone, offline:true, acceptDownloads:true,
    reducedMotion:'reduce'
  });
  const requests = [], errors = [];
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(7000);
    page.on('request',r => { if (/^https?:/.test(r.url())) requests.push(r.url()) });
    page.on('pageerror',err => errors.push(err.message));
    await page.goto(start);
    if (phone) await page.click('#language');
    assert.equal(await page.getAttribute('html','lang'),phone ? 'zh-CN' : 'en');
    assert.equal(await page.innerText('#count'),'0');
    await page.click('#save');
    assert.equal(await page.innerText('#count'),'1');
    await page.click('#undo');
    assert.equal(await page.innerText('#count'),'0');

    await page.click('#try');
    const download = page.waitForEvent('download');
    await page.click('#getFile:enabled');
    const pdf = await download;
    assert.equal(pdf.suggestedFilename(),'TapTada.pdf');
    const result = await fs.readFile(await pdf.path());
    assert.match(result.toString('ascii',0,8),/^%PDF-/);
    assert.match(result.toString('ascii',result.length-8),/%%EOF/);
    await page.click('#exit');
    await page.click('#skip');

    await page.click('#try');
    await page.fill('#text','a b c');
    assert.equal(await page.innerText('#quantity'),'5');
    await page.click('[data-choice="1"]');
    assert.equal(await page.innerText('#quantity'),'3');
    await page.click('#keep');
    await page.keyboard.press('Escape');
    await page.click('#collection');
    await page.click('.itemRow button:first-child');
    assert.equal(await page.getAttribute('[data-choice="1"]','aria-pressed'),'true');
    assert.notEqual(await page.inputValue('#text'),'a b c');

    await page.reload();
    assert.equal(await page.innerText('#count'),'0');
    assert.deepEqual(await page.evaluate(()=>[localStorage.length,sessionStorage.length]),[0,0]);
    for (const tab of await page.locator('#stages .step').all()) {
      await tab.click();
      await page.waitForFunction(() => {
        const shot=document.getElementById('screen');
        return shot.complete && shot.naturalWidth>0;
      });
    }
    assert.deepEqual(requests,[]);
    assert.deepEqual(errors,[]);
    console.log(phone ? 'PASS · mobile / Chinese' : 'PASS · desktop / English');
  } finally {
    await context.close();
  }
}

(async()=>{
  const browser=await chromium.launch({headless:true,
    ...(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {})});
  try {
    await check(browser,false);
    await check(browser,true);
  } finally {
    await browser.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1});
