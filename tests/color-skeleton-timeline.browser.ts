import { currentParts } from './gallery-counts.ts';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { createComponentServer } from './component-server.ts';
const root = process.cwd(), state = process.env.CT_STATE ?? 'final', engine = process.env.SOP_BROWSER === 'webkit' ? 'webkit' : 'chromium', out = path.join(root, '.test-output/cst', state + '-' + engine);
fs.mkdirSync(out, { recursive: true });
const dir = path.join(root, '.test-output/cst/fixture-' + state + '-' + engine);
fs.mkdirSync(dir, { recursive: true });
const all = currentParts().filter(r => ['colors', 'skeletons', 'timelines'].includes(r.category) && !r.id.startsWith('lgc-')), selected = process.env.CT_IDS?.split(',');
const source = process.env.CT_SOURCE_ROOT ?? '';
const records = all.filter((r: any) => !selected || selected.includes(r.id));
fs.writeFileSync(path.join(dir, 'index.html'), '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><style>*{box-sizing:border-box}body{margin:0;padding:20px;background:#181e20;color:#eee;font:14px Arial}#host{width:min(100%,400px)}@media(max-width:350px){body{padding:12px}}</style><section id="host"></section><script type="module" src="./entry.ts"></script>');
fs.writeFileSync(path.join(dir, 'entry.ts'), records.map((r: any, i: number) => `import{init as i${i}}from'/${source ? source + '/' : ''}src/parts/${r.category}/${r.id}/vanilla/init.ts';import'/${source ? source + '/' : ''}src/parts/${r.category}/${r.id}/styles.css';`).join('\n') + `const records=${JSON.stringify(records.map((r: any) => ({ ...r, markup: fs.readFileSync(`${source ? source + '/' : ''}src/parts/${r.category}/${r.id}/markup.html`, 'utf8') })))},inits=[${records.map((_: any, i: number) => 'i' + i)}];window.mount=(i,options={})=>{window.api?.destroy();const h=document.querySelector('#host');h.innerHTML=records[i].markup;window.api=inits[i](h.firstElementChild,options);};window.ready=true;`);
const server = await createComponentServer('cst-verify-' + engine);
await server.listen();
const b = await (engine === 'webkit' ? webkit : chromium).launch({ headless: true, ...(engine === 'chromium' && process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}) });
const errors: string[] = [], results: any[] = [];
try {
    const p = await b.newPage({ viewport: { width: 440, height: 1000 }, reducedMotion: 'reduce' });
    p.setDefaultTimeout(7000);
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(server.resolvedUrls!.local[0] + path.relative(root, path.join(dir, 'index.html')), { timeout: 120000 });
    await p.waitForFunction(() => (window as any).ready, undefined, { timeout: 120000 });
    const update = async (o: any) => p.evaluate(o => (window as any).api.update(o), o);
    const value = async () => p.evaluate(() => (window as any).api.getState());
    for (const width of [440, 320]) {
        await p.setViewportSize({ width, height: 1000 });
        for (const [i, r] of records.entries()) {
            await p.evaluate(i => (window as any).mount(i), i);
            await p.evaluate(() => document.fonts.ready);
            await p.mouse.move(0, 0);
            const h = p.locator('#host'), el = h.locator('.sop-sig');
            await h.screenshot({ path: path.join(out, `${r.id}-${width}.png`) });
            assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, r.id + ' default overflow');
            let checks: string[] = [];
            if (r.category === 'colors') {
                const hex = h.locator('[data-hex]');
                const defaultColor = await el.evaluate(node=>JSON.parse(node.getAttribute('data-sg-config')!).defaultValue);
                assert.equal((await value()).value,defaultColor,r.id+' initial');
                await hex.fill('#a1b2c3');
                await hex.press('Enter');
                assert.equal((await value()).value, '#A1B2C3', r.id + ' hex');
                await hex.fill('#broken');
                await hex.press('Enter');
                assert.equal((await value()).valid, false, r.id + ' invalid');
                assert.equal(await hex.getAttribute('aria-invalid'), 'true');
                await hex.press('Escape');
                assert.equal((await value()).value, '#A1B2C3');
                const palette = h.locator('[data-swatch]').nth(2), sw = await palette.getAttribute('data-swatch');
                if (await palette.isVisible()) {
                    await p.emulateMedia({ reducedMotion: 'no-preference' });
                    const before = (await palette.boundingBox())!;
                    await palette.hover();
                    const after = (await palette.boundingBox())!;
                    assert.ok(Math.abs(before.y - after.y) < .5, r.id + ' fixed hover target');
                    await p.emulateMedia({ reducedMotion: 'reduce' });
                    await palette.click();
                    assert.equal((await value()).value, sw, r.id + ' palette');
                }
                const axis = h.locator('input[type=range]:visible').first();
                // Use a chromatic midtone. One degree of hue can round to the same RGB on a muted sample.
                await hex.fill('#4080C0');
                await hex.press('Enter');
                assert.equal((await value()).value, '#4080C0');
                const before = (await value()).value;
                if (await axis.count()) {
                    await axis.focus();
                    await p.keyboard.press('ArrowRight');
                    assert.notEqual((await value()).value, before, r.id + ' native range');
                }
                const sv = h.locator('.sg-color-sv');
                if (await sv.isVisible()) {
                    const box = (await sv.boundingBox())!;
                    await p.mouse.click(box.x + box.width * .7, box.y + box.height * .4);
                    assert.notEqual((await value()).value, before, r.id + ' sv');
                }
                await update({ readOnly: true });
                assert.ok(await hex.getAttribute('readonly') !== null);
                if (await axis.count())
                    assert.ok(await axis.isDisabled());
                await update({ readOnly: false, disabled: true });
                assert.ok(await hex.isDisabled());
                await update({ disabled: false });
                await p.evaluate(() => (window as any).api.reset());
                assert.equal((await value()).value, defaultColor, r.id+' reset');
                await update({ label: '長いラベルのある色選択 LongLabelWithoutSpaces'.repeat(3) });
                await el.evaluate(e => e.setAttribute('dir', 'rtl'));
                checks = ['HEX', 'invalid/Escape', 'palette', 'native range', 'SV', 'readOnly', 'disabled', 'reset', 'long-label/RTL'];
            }
            else if (r.category === 'skeletons') {
                await update({ loading: false });
                await h.screenshot({ path: path.join(out, `${r.id}-${width}-loaded.png`) });
                await h.locator('[data-sg-slot]').evaluate(e => { const x = document.createElement('input'); x.setAttribute('data-retained', ''); e.append(x); });
                const input = h.locator('[data-retained]');
                await input.fill('入力の保持');
                await input.focus();
                await update({ loading: true, rows: 8, paused: true });
                assert.equal(await h.locator('[data-sg-owned] .sg-sk-lines>i').count(), 8, r.id + ' rows8');
                assert.equal(await el.getAttribute('aria-busy'), 'true');
                assert.ok(await input.isHidden());
                assert.equal(await input.evaluate(e => e === document.activeElement), false);
                await update({ loading: false });
                assert.equal(await input.inputValue(), '入力の保持');
                assert.equal(await el.getAttribute('aria-busy'), 'false');
                await update({ loading: true, rows: 2, paused: false });
                assert.equal(await h.locator('[data-sg-owned] .sg-sk-lines>i').count(), 2);
                await el.evaluate(e => e.setAttribute('dir', 'rtl'));
                checks = ['loading', 'retained slot/input', 'focus recovery', 'rows2/8', 'paused', 'RTL'];
            }
            else {
                const summaries = h.locator('summary');
                assert.equal(await summaries.count(), 3, r.id + ' events');
                const first = summaries.first();
                await p.emulateMedia({ reducedMotion: 'no-preference' });
                await first.focus();
                const before = await first.locator('..').getAttribute('open');
                await p.keyboard.press('Enter');
                assert.notEqual(await first.locator('..').getAttribute('open'), before);
                assert.equal(await first.locator('..').locator('.sg-event-body').evaluate(e => getComputedStyle(e).animationName), 'none', r.id + ' static record text');
                assert.equal(await first.locator('..').locator('.sg-event-body').evaluate(e => getComputedStyle(e).transform), 'none');
                await p.emulateMedia({ reducedMotion: 'reduce' });
                await p.keyboard.press('Space');
                    const list = h.locator('.sg-timeline-list');
                    if (await list.evaluate(e => e.scrollWidth > e.clientWidth + 1)) {
                        await update({ expanded: [] });
                        for (const direction of ['ltr', 'rtl']) for (const scale of [1, .75, 1.25]) {
                            await el.evaluate((e, options) => {
                                (e as HTMLElement).dir = options.direction;
                                e.style.transform = `scale(${options.scale})`;
                                e.style.transformOrigin = 'top left';
                            }, {direction, scale});
                            await first.focus();
                            for (const key of ['Tab', 'Tab', 'Shift+Tab', 'Shift+Tab']) {
                                await p.keyboard.press(key);
                                const visible = await list.evaluate(e => {
                                    const focused = document.activeElement;
                                    if (!(focused instanceof HTMLElement) || !e.contains(focused)) return false;
                                    const view = e.getBoundingClientRect(), box = focused.getBoundingClientRect();
                                    return box.left >= view.left - 1 && box.right <= view.right + 1;
                                });
                                assert.equal(visible, true, r.id + ` keyboard reveal ${direction}/${scale}`);
                            }
                        }
                        await el.evaluate(e => { e.removeAttribute('dir'); e.style.transform = ''; });
                    }

                assert.equal(await first.locator('..').getAttribute('open'), before);
                await update({ expanded: [] });
                await h.screenshot({ path: path.join(out, `${r.id}-${width}-closed.png`) });
                await update({ expanded: undefined });
                await first.click();
                await h.screenshot({ path: path.join(out, `${r.id}-${width}-first-open.png`) });
                await update({ items: [{ id: 'long', title: '長い記録名 LongUnbrokenTitleForResponsiveVerification'.repeat(3), date: '2026年12月03日 木曜日 18:30 JST', description: '本文の内容を読みながら状態と日時の関係を確認します。'.repeat(4), status: 'active', meta: 'Review / 02', href: 'https://example.com/review' }], expanded: ['long'] });
                await el.evaluate(e => e.setAttribute('dir', 'rtl'));
                assert.equal(await h.locator('summary').count(), 1);
                const a = h.locator('.sg-event-link');
                if (await a.count())
                    assert.equal(await a.getAttribute('href'), 'https://example.com/review');
                checks = ['Enter/Space/click', 'controlled expanded', 'open/closed', 'items update', 'long date/title/RTL'];
            }
            assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, r.id + ' stress overflow');
            const bounds = await h.boundingBox();
            await p.evaluate(() => (window as any).api.destroy());
            results.push({ id: r.id, category: r.category, width, bounds, checks });
            console.log('PASS', engine, width, r.id);
        }
    }
    assert.deepEqual(errors, []);
    fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify({ engine, results, errors }, null, 2));
    console.log('PASS', results.length, 'part/width cases');
}
finally {
    await b.close();
    await server.close();
}
