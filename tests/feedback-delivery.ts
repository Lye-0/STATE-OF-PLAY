import type { Page } from 'playwright';
import type { FoundationController } from '../src/shared/foundation/core.ts';
import assert from 'node:assert/strict';

/** Exercise the actual top layer, with no gallery CSS or demo controls. */
export async function checkFeedbackDelivery(page: Page, category: string, count: number) {
  if (!['hints', 'toasts', 'sliders'].includes(category)) return;
  const tested = await page.evaluate((category) => {
    const controllers = (window as Window & { controllers?: FoundationController[] }).controllers;
    const hosts = document.querySelectorAll<HTMLElement>('[data-part]');
    for (const [index, host] of hosts.entries()) {
      const check = (ok: boolean, reason: string) => {
        if (!ok) throw Error(host.dataset.part + ' ' + reason);
      };
      const q = (selector: string) => host.querySelector<HTMLElement>(selector)!;
      const hit = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        check(
          el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)),
          el.className + ' hit target',
        );
      };
      if (category === 'sliders') {
        const input = host.querySelector<HTMLInputElement>('input[type=range]')!;
        // 70 is on both the 1 and 5 step grids and below the initial upper handle.
        input.value = '70';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        check(input.value === '70' && q('[data-reading]').innerText.includes('70'), 'reading follows input');
      } else if (category === 'hints') {
        const trigger = q('[data-hint-trigger]'),
          panel = q('[data-hint-panel]');
        trigger.scrollIntoView({ block: 'center' });
        trigger.click();
        const box = panel.getBoundingClientRect();
        check(
          box.height > 0 &&
            box.top >= 0 &&
            box.bottom <= innerHeight + 1 &&
            box.left >= 0 &&
            box.right <= innerWidth + 1,
          'panel fits',
        );
        hit(trigger);
        if (panel.getAttribute('role') === 'dialog') {
          hit(q('[data-hint-action]'));
          q('[data-hint-action]').click();
        } else {
          trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        }
        check(panel.hidden, 'dismissal');
      } else {
        let calls = 0;
        controllers![index].notify!({
          title: '編集内容を確認してください',
          description: '長い資料名 ' + 'W'.repeat(55),
          duration: 0,
          actionLabel: '確認',
          onAction() {
            calls++;
          },
        });
        const notice = q('.ff-notice');
        check(notice.scrollWidth <= notice.clientWidth + 1, 'long title and description fit');
        hit(q('[data-notice-close]'));
        hit(q('[data-notice-action]'));
        q('[data-notice-action]').click();
        check(calls === 1 && !notice.isConnected, 'action dispatched once and dismissed in reduced motion');
      }
    }
    return hosts.length;
  }, category);
  assert.equal(tested, count);
}
