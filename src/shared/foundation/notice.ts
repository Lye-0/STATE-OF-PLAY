import {
  createCore,
  syncHeading,
  q,
  escape,
  svg,
  uniqueId,
  type FoundationConfig,
  type FoundationOptions,
  type FoundationController,
  type Notice,
} from './core.ts';
export function renderToast(_o: FoundationOptions): string {
  return '<div data-toast-example hidden></div><div class="ff-toast-stack" data-toast-stack></div>';
}
/** Timing is real notification lifetime, not fake task progress. No polling or permanent RAF. */
type Artwork = {
  clipMotion?: boolean;
  createNoticeArtwork: (el: HTMLElement) => void;
  revealNotice: (el: HTMLElement, variant: FoundationConfig['variant'], reduced: boolean) => Animation[];
  retireNotice: (el: HTMLElement, variant: FoundationConfig['variant'], reduced: boolean) => Animation | null;
};
export function createToast({ clipMotion, createNoticeArtwork, revealNotice, retireNotice }: Artwork) {
  return function mountToast(
    root: HTMLElement,
    config: FoundationConfig,
    options: FoundationOptions = {},
  ): FoundationController {
    const c = createCore(root, config, options);
    if (!root.querySelector('[data-toast-stack]')) root.innerHTML = renderToast(c.options);
    const stack = q<HTMLElement>(root, '[data-toast-stack]'),
      media = matchMedia('(prefers-reduced-motion: reduce)');
    stack.setAttribute('popover', 'manual');
    stack.hidden = true;
    // Transformed entries must not enlarge the scroll range of a short stack.
    // Keep the full intrinsic grid height so a long stack still scrolls.
    const list = clipMotion ? document.createElement('div') : stack;
    if (list !== stack) {
      list.className = 'ff-notice-list';
      stack.append(list);
      c.cleanup(() => list.remove());
    }
    type Entry = {
      id: string;
      el: HTMLElement;
      timer: number;
      removeTimer: number;
      remaining: number;
      started: number;
      hover: boolean;
      focus: boolean;
      closing: boolean;
      duration: number;
      life: AbortController;
      meter: Animation | null;
      entrance: Animation[];
      exit: Animation | null;
      origin: HTMLElement | null;
    };
    const entries: Entry[] = [];
    const paused = (e: Entry) => e.hover || e.focus || document.hidden || !!c.options.paused;
    function stop(e: Entry) {
      if (e.timer) {
        clearTimeout(e.timer);
        e.timer = 0;
        e.remaining = Math.max(0, e.remaining - (performance.now() - e.started));
      }
      e.meter?.pause();
      e.el.dataset.paused = 'true';
    }
    function start(e: Entry) {
      if (c.dead || e.closing || paused(e) || !e.duration || e.timer) return;
      if (e.remaining <= 0) {
        dismiss(e.id);
        return;
      }
      e.started = performance.now();
      e.timer = window.setTimeout(() => dismiss(e.id), e.remaining);
      e.meter?.play();
      e.el.dataset.paused = 'false';
    }
    function finalize(e: Entry) {
      clearTimeout(e.timer);
      clearTimeout(e.removeTimer);
      e.entrance.forEach((animation) => animation.cancel());
      e.exit?.cancel();
      e.meter?.cancel();
      e.life.abort();
      e.el.remove();
      const i = entries.indexOf(e);
      if (i >= 0) entries.splice(i, 1);
      if (!entries.length) {
        try {
          stack.hidePopover();
        } catch {}
        stack.hidden = true;
      }
    }
    function dismiss(id?: string, immediate = false) {
      for (const e of [...entries]) {
        if (id && e.id !== id) continue;
        if (e.closing) {
          if (immediate) finalize(e);
          continue;
        }
        e.closing = true;
        stop(e);
        for (const animation of e.entrance) {
          if (
            animation.playState === 'running' &&
            animation.effect instanceof KeyframeEffect &&
            animation.effect.target === e.el
          ) {
            // Freeze the current pose when a notification is dismissed during arrival.
            const { opacity, transform } = getComputedStyle(e.el);
            Object.assign(e.el.style, { opacity, transform });
          }
          animation.cancel();
        }
        const hadFocus = e.el.contains(document.activeElement);
        e.el.removeAttribute('role');
        e.el.setAttribute('aria-hidden', 'true');
        e.el.inert = true;
        e.el.dataset.closing = 'true';
        if (hadFocus) {
          const next = entries.find((n) => n !== e && !n.closing);
          if (next)
            next.el.querySelector<HTMLButtonElement>('[data-notice-close]')?.focus({ preventScroll: true });
          else if (e.origin?.isConnected && e.origin !== document.body && !e.origin.closest('[inert]'))
            e.origin.focus({ preventScroll: true });
          else root.querySelector<HTMLElement>('[data-notify]')?.focus({ preventScroll: true });
        }
        if (immediate || media.matches || document.hidden) {
          finalize(e);
          continue;
        }
        e.exit = retireNotice(e.el, config.variant, media.matches);
        e.removeTimer = window.setTimeout(() => finalize(e), 175);
      }
    }
    function notify(notice: Notice): string {
      if (c.dead || c.options.disabled) return '';
      const id = uniqueId('ff-notice'),
        el = document.createElement('div');
      el.className = 'ff-notice';
      el.dataset.tone = notice.tone ?? 'info';
      el.dataset.notice = id;
      // The only live node is this actual notice; there is no visually-hidden duplicate announcement.
      el.setAttribute('role', notice.tone === 'error' ? 'alert' : 'status');
      el.setAttribute('aria-atomic', 'true');
      const icon = notice.tone === 'success' ? 'check' : 'info';
      el.innerHTML = `<span class="rs-notice-line" aria-hidden="true"></span><span class="ff-notice-icon" aria-hidden="true">${svg(icon)}</span><div class="ff-notice-copy"><strong>${escape(notice.title)}</strong><p>${escape(notice.description)}</p>${notice.actionLabel ? `<button type="button" class="ff-inline-action" data-notice-action>${escape(notice.actionLabel)} <span aria-hidden="true">↗</span></button>` : ''}</div><button type="button" data-notice-close class="ff-icon-button" aria-label="通知を閉じる">${svg('close')}</button><span class="rs-lifetime" aria-hidden="true"><i></i></span>`;
      const requested = notice.duration ?? c.options.duration ?? 5500,
        duration = Number.isFinite(requested) ? Math.max(0, requested) : 5500;
      createNoticeArtwork(el);
      const entry: Entry = {
        id,
        el,
        timer: 0,
        removeTimer: 0,
        remaining: duration,
        started: 0,
        hover: false,
        focus: false,
        closing: false,
        duration,
        life: new AbortController(),
        meter: null,
        entrance: [],
        exit: null,
        origin: document.activeElement instanceof HTMLElement ? document.activeElement : null,
      };
      entries.push(entry);
      list.append(el);
      stack.hidden = false;
      try {
        stack.showPopover();
      } catch {}
      entry.entrance = revealNotice(el, config.variant, media.matches);
      const meter = q<HTMLElement>(el, '.rs-lifetime');
      meter.hidden = !duration;
      if (duration && !media.matches) {
        const scale = getComputedStyle(meter).writingMode === 'vertical-rl' ? 'scaleY' : 'scaleX';
        entry.meter = q<HTMLElement>(meter, 'i').animate(
          [{ transform: scale + '(1)' }, { transform: scale + '(0)' }],
          { duration, easing: 'linear', fill: 'forwards' },
        );
        entry.meter.pause();
      }
      const on = (target: EventTarget, type: string, handler: EventListener) =>
        target.addEventListener(type, handler, { signal: entry.life.signal });
      on(q(el, '[data-notice-close]'), 'click', () => dismiss(id));
      const action = el.querySelector('[data-notice-action]');
      if (action)
        on(action, 'click', () => {
          try {
            notice.onAction?.();
          } finally {
            dismiss(id);
          }
        });
      on(el, 'pointerenter', () => {
        entry.hover = true;
        stop(entry);
      });
      on(el, 'pointerleave', () => {
        entry.hover = false;
        start(entry);
      });
      on(el, 'focusin', () => {
        entry.focus = true;
        stop(entry);
      });
      on(el, 'focusout', () =>
        queueMicrotask(() => {
          if (c.dead || entry.closing) return;
          entry.focus = el.contains(document.activeElement);
          if (!entry.focus) start(entry);
        }),
      );
      while (entries.filter((e) => !e.closing).length > Math.max(1, c.options.maxNotices ?? 3)) {
        const first = entries.find((e) => !e.closing);
        if (!first) break;
        dismiss(first.id, true);
      }
      start(entry);
      return id;
    }
    c.on(document, 'visibilitychange', () => entries.forEach((e) => (document.hidden ? stop(e) : start(e))));
    c.on(media, 'change', () => {
      for (const e of [...entries]) {
        e.entrance.forEach((animation) => animation.cancel());
        if (media.matches) {
          e.meter?.cancel();
          e.meter = null;
          if (e.closing) finalize(e);
        }
      }
    });
    c.sync = () => {
      syncHeading(c);
      const b = root.querySelector<HTMLButtonElement>('[data-notify]');
      if (b) b.disabled = !!c.options.disabled;
      for (const e of entries) {
        if (paused(e)) stop(e);
        else start(e);
      }
    };
    c.notify = notify;
    c.dismiss = (id) => dismiss(id);
    c.cleanup(() => {
      for (const e of [...entries]) finalize(e);
    });
    c.sync('initial');
    return c;
  };
}
