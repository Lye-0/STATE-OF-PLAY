import assert from 'node:assert/strict';
import type {Page} from 'playwright';

/** Check the actual mounted downloads, including StrictMode remounts. */
export async function checkCalendarDelivery(page:Page, count:number) {
  const mounted = await page.locator('[data-part]').evaluateAll(hosts=>hosts.map(host=>({
    id:host.getAttribute('data-part'),
    switches:host.querySelectorAll('.ff-month-switch').length,
    faces:host.querySelectorAll('.ff-readout').length,
  })));
  assert.equal(mounted.length,count);
  for(const item of mounted){
    assert.equal(item.switches,1,item.id+' exported month picker mounted once');
    assert.equal(item.faces,1,item.id+' exported date readout mounted once');
  }

  const card = page.locator('[data-part="aperture-calendar"]');
  const trigger = card.locator('[data-open-face]');
  const input = card.locator('[data-date="0"]');
  const initial = await input.inputValue();
  await trigger.click();
  await card.locator('.ff-month-switch').click();
  const index = card.locator('.ff-month-index');
  assert.equal(await index.locator('button').count(),12);
  await page.keyboard.press('Escape');
  assert.equal(await index.isVisible(),false);
  assert.equal(await input.inputValue(),initial);
  await card.locator('.ff-month-switch').click();
  await index.locator('[data-jump="11"]').click();
  assert.match(await card.locator('[data-month-title]').innerText(),/\/ 12$/);
  assert.equal(await input.inputValue(),initial);
  await page.keyboard.press('Escape');
  assert.ok(await trigger.evaluate(button=>button===document.activeElement));
}
