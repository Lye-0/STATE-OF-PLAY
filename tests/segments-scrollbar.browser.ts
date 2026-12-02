/** Segments wrap real choices; decoration must never create a scroll container. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium, type Page} from 'playwright';
import {ROOT, buildCatalog, FORMATS} from '../scripts/catalog.ts';
import {getDelivery} from '../src/catalog/delivery.ts';
import {currentParts} from './gallery-counts.ts';
import {createGalleryTestServer} from './gallery-server.ts';
import {createComponentServer, openRenderedFixture} from './component-server.ts';
import {galleryReady} from './gallery-ready.ts';
import {selectSetting} from './detail-settings.ts';

const ids = currentParts().filter(p => p.category === 'segments').map(p => p.id);
const out = path.join(ROOT, '.test-output/segments-scrollbar');
fs.mkdirSync(out, {recursive: true});
const browser = await chromium.launch({headless: true,
  ...(process.env.CHROMIUM_PATH ? {executablePath: process.env.CHROMIUM_PATH} : {})});
const errors: string[] = [];
const gallery = await createGalleryTestServer('segments-scrollbar');
const components = await createComponentServer('segments-scrollbar-exports');
await gallery.listen();
await components.listen();

// Sample layout throughout a transition, including native scrollbar eligibility.
// scrollWidth alone includes harmless visible art and is not a scrollbar test.
async function check(page: Page, scope: string, context: string, frames = 30) {
  const failures = await page.locator(scope).evaluate(async (host, frames) => {
    const failed = new Set<string>();
    const roots = [...host.querySelectorAll<HTMLElement>('.sop-segments')];
    for (let frame = 0; frame < frames; frame++) {
      await new Promise(requestAnimationFrame);
      for (const root of roots) {
        const id = root.closest<HTMLElement>('[data-part],[data-preview-part]')?.dataset;
        const name = id?.part ?? id?.previewPart ?? root.className;
        const list = root.querySelector<HTMLElement>(':scope > .sop-choice-list')!;
        const style = getComputedStyle(list);
        for (const [axis, mode, excess] of [
          ['x', style.overflowX, list.scrollWidth - list.clientWidth],
          ['y', style.overflowY, list.scrollHeight - list.clientHeight],
        ] as const) {
          if (['auto', 'scroll'].includes(mode) && excess > 1) failed.add(`${name}: ${axis} scrollbar (${excess}px)`);
        }
        const rect = list.getBoundingClientRect();
        for (const item of list.querySelectorAll<HTMLElement>(':scope > .sop-choice-item')) {
          const r = item.getBoundingClientRect();
          if (r.left < rect.left - 1 || r.right > rect.right + 1) failed.add(`${name}: choice outside list`);
          const label = item.querySelector<HTMLElement>('.sop-choice-label')!;
          if (label.scrollWidth > label.clientWidth + 1 && getComputedStyle(label).display !== 'inline') failed.add(`${name}: label clipped`);
        }
      }
    }
    return [...failed];
  }, frames);
  assert.deepEqual(failures, [], context);
}
async function chooseAll(page: Page, scope: string, index: number) {
  await page.locator(scope).evaluate((host, index) => {
    for (const root of host.querySelectorAll('.sop-segments')) {
      const inputs = root.querySelectorAll<HTMLInputElement>('input[type=radio]');
      inputs[index < 0 ? inputs.length - 1 : index]?.click();
    }
  }, index);
}
function watch(page: Page) {page.on('pageerror', e => errors.push(e.message));}

try {
  const page = await browser.newPage({viewport: {width: 1440, height: 1000}});
  page.setDefaultNavigationTimeout(120000);watch(page);
  await page.goto(gallery.resolvedUrls!.local[0] + '?category=segments');
  await galleryReady(page);
  assert.equal(await page.locator('#part-grid [data-part]').count(), ids.length);
  // Visit every card to initialize lazy preview controllers before group sampling.
  for (const id of ids) {
    const card = page.locator(`[data-part="${id}"]`);
    await card.scrollIntoViewIfNeeded();
    await card.locator('input[type=radio]').last().click();
    await check(page, `[data-part="${id}"]`, `lazy gallery ${id}`);
  }
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({width, height: 1000});
    for (const index of [2, 0, 1]) {
      await chooseAll(page, '#part-grid', index);
      await check(page, '#part-grid', `gallery ${width}/${index}`);
    }
    console.log(`PASS gallery: ${ids.length} segments, ${width}px, three selections and transition frames`);
  }
  await page.setViewportSize({width: 1440, height: 1000});
  for (const id of ['origami-segments', 'paddle-segments', 'ticket-segments', 'detent-crown-segments']) {
    const card = page.locator(`[data-part="${id}"]`);
    await card.scrollIntoViewIfNeeded();
    await card.locator('input[type=radio]').last().focus();
    await page.keyboard.press('Home');
    assert.ok(await card.locator('input[type=radio]').first().isChecked());
    await page.keyboard.press('End');
    assert.ok(await card.locator('input[type=radio]').last().isChecked());
    await card.locator('input[type=radio]').nth(1).click();
    await page.waitForTimeout(700);
    await card.screenshot({path: path.join(out, `after-${id}.png`)});
  }
  // Every actual detail preview, plus changed counts, axes and longer labels.
  for (const id of ids) {
    await page.locator(`[data-open="${id}"]`).click();await galleryReady(page);
    const detail = page.locator('#part-details');
    await detail.locator('[data-selection-count="7"]').click();
    await detail.locator('.sop-choice-label').evaluateAll(labels => labels.forEach((label, i) => label.textContent = `長い日本語の選択肢と表示設定 ${i + 1}`));
    for (const width of [768, 390, 320]) {
      await page.setViewportSize({width, height: 1000});
      await chooseAll(page, '#part-details', -1);
      await check(page, '#part-details', `detail ${id}/${width}`, 3);
    }
    await selectSetting(detail.locator('[data-selection-axis]'), 'vertical');
    await check(page, '#part-details', `detail ${id}/vertical`, 3);
    await detail.locator('.close-detail').click();
    console.log(`PASS detail: ${id}`);
  }
  console.log(`PASS detail: all ${ids.length} segments, seven long Japanese labels, three widths and vertical orientation`);
  await page.close();

  const {parts} = buildCatalog(ROOT, ids, {appearance: false});
  // Check every delivered format/layout, and execute both React and Vanilla outside the gallery.
  for (const part of parts) for (const format of FORMATS) for (const layout of ['portable', 'original'] as const) {
    const css = getDelivery(part, format, layout).files.find(f => f.sourceName === 'src/shared/selection-base.css');
    assert.equal(css?.code, fs.readFileSync(path.join(ROOT, 'src/shared/selection-base.css'), 'utf8'), `${part.id}/${format}/${layout}: current shared CSS exported`);
  }
  for (const [format, layout] of [['js', 'portable'], ['tsx', 'original']] as const) {
    const directory = path.join(out, `${format}-${layout}`);
    fs.mkdirSync(directory, {recursive: true});
    const imports: string[] = [];
    for (const [i, part] of parts.entries()) {
      const delivery = getDelivery(part, format, layout);
      for (const file of delivery.files) {
        const target = path.join(directory, part.id, file.name);
        fs.mkdirSync(path.dirname(target), {recursive: true});fs.writeFileSync(target, file.code);
      }
      imports.push(format === 'tsx' ? `import C${i} from './${part.id}/${delivery.entry}';` : `import {init as init${i}} from './${part.id}/${delivery.entry}';`);
      if (format === 'js') {
        const css = delivery.files.find(f => f.sourceName?.endsWith(`/${part.id}/styles.css`))!;
        imports.push(`import './${part.id}/${css.name}';`);
      }
    }
    const entries = parts.map((p, i) => format === 'tsx' ? `<section data-part="${p.id}"><C${i} items={items} name="${p.id}" defaultValue="choice-2"/></section>` : `<section data-part="${p.id}">${p.markup}</section>`).join('');
    const source = format === 'tsx'
      ? `import React from 'react';import{createRoot}from'react-dom/client';${imports.join('\n')}const items=Array.from({length:7},(_,i)=>({value:'choice-'+(i+1),label:'長い日本語の選択肢と表示設定 '+(i+1)}));createRoot(document.querySelector('#root')).render(<React.StrictMode>${entries}</React.StrictMode>);`
      : `${imports.join('\n')}document.querySelector('#root').innerHTML=${JSON.stringify(entries)};${parts.map((_, i) => `init${i}(document.querySelectorAll('.sop-segments')[${i}]);`).join('\n')}`;
    fs.writeFileSync(path.join(directory, 'entry.jsx'), source);
    fs.writeFileSync(path.join(directory, 'index.html'), '<!doctype html><html lang="ja"><head><meta charset="utf-8"><link rel="icon" href="data:,"><style>*{box-sizing:border-box}body{margin:0;padding:24px;background:#111;color:#eee;font:14px Arial}section{max-width:630px;margin:30px auto}</style></head><body><form id="root"></form><script type="module" src="./entry.jsx"></script></body></html>');
    const fixture = await browser.newPage();watch(fixture);
    await openRenderedFixture(fixture, components.resolvedUrls!.local[0] + path.relative(ROOT, path.join(directory, 'index.html')), parts.length);
    for (const width of [1440, 768, 390, 320]) for (const dir of ['ltr', 'rtl']) {
      await fixture.setViewportSize({width, height: 1000});
      await fixture.locator('html').evaluate((el, dir) => el.setAttribute('dir', dir), dir);
      for (const index of [-1, 0]) {
        await chooseAll(fixture, '#root', index);
        await check(fixture, '#root', `${format}/${layout}/${width}/${dir}/${index}`);
      }
    }
    assert.equal(await fixture.locator('input:checked').count(), parts.length);
    await fixture.close();
    console.log(`PASS exports: ${parts.length} ${format}/${layout} components, four widths, LTR/RTL, transition frames`);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();await gallery.close();await components.close();
}
