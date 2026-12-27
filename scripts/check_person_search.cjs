// After python3 -B build.py, run: node scripts/check_person_search.cjs [path/to/index.html]
// Uses an installed Playwright browser, with optional BROWSER=webkit and BROWSER_PATH.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium, webkit } = require('playwright');
const engine = process.env.BROWSER || 'chromium';
const url = pathToFileURL(process.argv[2] || path.join(__dirname, '..', 'index.html')).href;

async function check(page, lang, compact) {
  const zh = lang === 'zh';
  const search = page.locator('#personSearch');
  const panel = page.locator('#filterDisclosure');
  const results = page.locator('#miniList [data-person]');
  const isOpen = () => panel.evaluate(el => el.open);
  const profile = () => page.locator('#profileHeading').evaluate(el => el.firstChild.textContent);
  const lin = zh ? '林则徐' : 'Lin Zexu';
  const sun = zh ? '孙中山' : 'Sun Yat-sen';
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https?:/, route => { errors.push(route.request().url()); return route.abort(); });
  // A person deep link intentionally opens that person's dossier. Start at the map.
  await page.goto(url + '#atlas?lang=' + lang);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await results.count(), 72);
  assert.equal(await profile(), sun);
  assert.equal(await page.evaluate(() => researchData.findings.meta.eventCount), 1098);
  assert.equal(await isOpen(), !compact);
  if (compact) await page.locator('#filterToggle').click();
  const visibleSearch = async () => {
    const bounds = await search.evaluate(async input => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const { top, bottom } = input.getBoundingClientRect();
      const header = document.querySelector('.topbar').getBoundingClientRect();
      const results = document.getElementById('miniList').getBoundingClientRect();
      return { top, bottom, header: header.bottom, results: results.top, height: innerHeight };
    });
    assert.ok(bounds.top >= bounds.header && bounds.results + 60 <= bounds.height);
    assert.ok(bounds.results >= bounds.bottom && bounds.results - bounds.bottom <= 12);
    return bounds.top;
  };
  const initialTop = await visibleSearch();
  assert.equal(await page.locator('#miniList [tabindex="0"]').count(), 1);
  assert.ok(await page.locator('#miniList .active').evaluate(el => {
    const row = el.getBoundingClientRect(), list = el.parentElement.getBoundingClientRect();
    return row.top >= list.top - 1 && row.bottom <= list.bottom + 1;
  }));
  await search.fill(lin);
  assert.equal(await results.count(), 1);
  assert.equal(await results.getAttribute('data-person'), 'p_lin_zexu');
  for (const language of [zh ? 'en' : 'zh', lang]) {
    await page.locator(`button[data-lang="${language}"]`).click();
    assert.ok(Math.abs(await visibleSearch() - initialTop) < 4);
    assert.equal(await search.inputValue(), lin);
    assert.equal(await results.locator('.index-name').innerText(), language === 'zh' ? '林则徐' : 'Lin Zexu');
  }
  await search.focus();

  // Some IMEs end composition just before the confirming Enter (legacy key code 229).
  for (const [keyCode, isComposing, repeat] of [[13, true, false], [229, false, false], [13, false, true]]) {
    const actual = await search.evaluate((input, init) => {
      const e = new KeyboardEvent('keydown', {
        key: 'Enter', code: 'Enter', bubbles: true, cancelable: true, ...init
      });
      input.dispatchEvent(e);
      return [e.keyCode, e.isComposing, e.repeat, e.defaultPrevented];
    }, { keyCode, isComposing, repeat });
    assert.deepEqual(actual, [keyCode, isComposing, repeat, false]);
    assert.equal(await profile(), sun);
    assert.ok(await isOpen());
    assert.ok(await search.evaluate(el => el === document.activeElement));
    assert.equal(await search.inputValue(), lin);
  }

  // A fresh Enter must work immediately, without editing the confirmed text.
  await search.press('Enter');
  assert.equal(await profile(), lin);
  assert.equal(await isOpen(), !compact);
  const point = page.locator('#placeLayer [data-place="fuzhou"]');
  await point.press('Enter');
  assert.ok(await page.locator('#placeDetails [data-open-event="p_lin_zexu:full:birth"]').isVisible());
  await page.locator('#closePlaceDetails').press('Enter');
  assert.ok(await point.evaluate(el => el === document.activeElement));
  await page.keyboard.press('Space');
  assert.ok(await page.locator('#placeHeading').isVisible());
  await page.locator('#closePlaceDetails').click();
  await page.locator('#placeSelect').selectOption('xiamen');
  await page.locator('#placeForm button').click();
  assert.ok(await page.locator('#placeDetails [data-open-event="p_lin_zexu:full:xiamen"]').isVisible());
  await page.locator('#closePlaceDetails').click();

  if (compact) await page.locator('#filterToggle').click();
  await search.fill(zh ? '孙' : 'Sun');
  assert.ok(await results.count() > 1);
  await search.press('Enter');
  assert.equal(await profile(), lin);
  assert.ok(await isOpen());
  await search.press('ArrowDown');
  const cursor = page.locator('#miniList button:focus');
  const first = await cursor.getAttribute('data-person');
  await page.keyboard.press('ArrowDown');
  assert.notEqual(await cursor.getAttribute('data-person'), first);
  await page.keyboard.press('Home');
  assert.equal(await cursor.getAttribute('data-person'), first);
  assert.equal(await profile(), lin);
  await page.keyboard.press('Shift+Tab');
  assert.ok(await search.evaluate(n => n === document.activeElement));
  // An exact name takes precedence over mentions in other biographies.
  await search.fill(sun);
  assert.ok(await results.count() > 1);
  await search.press('Enter');
  assert.equal(await profile(), sun);
  assert.equal(await isOpen(), !compact);
  if (compact) await page.locator('#filterToggle').click();
  await search.fill(zh ? '林则' : 'Lin Zex');
  assert.equal(await results.count(), 1);
  await search.press('Enter');
  assert.equal(await profile(), lin);
  assert.equal(await isOpen(), !compact);
  if (compact) await page.locator('#filterToggle').click();
  await search.fill(sun);
  await page.locator('#miniList [data-person="p_sun_yat_sen"]').click();
  assert.equal(await profile(), sun);
  assert.equal(await isOpen(), !compact);
  if (compact) await page.locator('#filterToggle').click();
  await page.locator('#miniList .active').press('Enter');
  if (compact) await page.locator('#filterToggle').click();
  // A keyboard hint must not move the period button during a pointer click.
  const lateQing = page.locator('#periodList [data-period="late_qing_1840_1911"]');
  await lateQing.click();
  assert.equal(await lateQing.getAttribute('aria-pressed'), 'true');
  assert.equal(await profile(), sun);
  await page.locator('#roleGuideLabel').press('Enter');
  assert.equal(await page.locator('#roleDefinitions dd:visible').count(), 5);
  assert.deepEqual(errors, []);
}

(async () => {
  const browser = await ({ chromium, webkit })[engine].launch({
    headless: true, executablePath: process.env.BROWSER_PATH
  });
  try {
    for (const width of [390, 1280]) for (const lang of ['zh', 'en']) {
      const compact = width === 390;
      const page = await browser.newPage({
        viewport: { width, height: compact ? 844 : 800 }, isMobile: compact, hasTouch: compact
      });
      page.setDefaultTimeout(8000);
      await check(page, lang, compact);
      await page.close();
      console.log('PASS', engine, browser.version(), width, lang);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
