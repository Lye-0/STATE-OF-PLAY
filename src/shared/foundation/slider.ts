import {
  createCore,
  numericValue,
  bounds,
  heading,
  syncHeading,
  q,
  escape,
  setName,
  uniqueId,
  type FoundationConfig,
  type FoundationOptions,
  type FoundationController,
} from './core.ts';
export function renderSlider(o: FoundationOptions): string {
  return (
    heading(o) +
    `<output class="ff-reading" data-reading>${escape(o.range ? '20 – 80' : (o.value ?? o.defaultValue ?? 62))}<small>${escape(o.unit ?? '%')}</small></output><div class="ff-slider"><div class="ff-rail" aria-hidden="true"><span class="ff-fill"></span><span class="ff-ticks"></span></div><input data-range="0" type="range" aria-label="${escape(o.label)}"><input data-range="1" type="range" aria-label="${escape(o.label)} 上限" ${o.range ? '' : 'hidden'}></div><div class="ff-scale"><span data-min></span><span data-step></span><span data-max></span></div>`
  );
}
export function mountSlider(
  root: HTMLElement,
  config: FoundationConfig,
  options: FoundationOptions = {},
): FoundationController {
  const c = createCore(root, config, options, numericValue);
  if (!root.querySelector('[data-range]')) root.innerHTML = renderSlider(c.options);
  const inputs = [q<HTMLInputElement>(root, '[data-range="0"]'), q<HTMLInputElement>(root, '[data-range="1"]')],
    read = q<HTMLOutputElement>(root, '[data-reading]');
  const ids = inputs.map(() => uniqueId('sop-range'));
  inputs.forEach((input, i) => (input.id = ids[i]));
  read.htmlFor.value = ids.join(' ');
  const rail = q<HTMLElement>(root, '.ff-slider');
  const profile = getComputedStyle(root).getPropertyValue('--score').trim();
  const marks = profile
    ? Array.from({ length: 33 }, (_, i) => {
        const mark = document.createElement('i');
        mark.style.setProperty('--x', String(i / 32));
        mark.style.setProperty('--wave', String(Math.sin(i * 0.72)));
        mark.style.setProperty('--beat', String(0.25 + 0.75 * Math.abs(Math.sin(i * 2.1) * Math.cos(i * 0.17))));
        return mark;
      })
    : [];
  const score = document.createElement('div');
  if (profile) {
    score.className = 'ff-score';
    score.setAttribute('aria-hidden', 'true');
    score.append(...marks);
    rail.prepend(score);
    c.cleanup(() => score.remove());
  }
  c.sync = () => {
    syncHeading(c);
    const o = c.options,
      [min, max, step] = bounds(o),
      values = Array.isArray(c.data) ? (c.data as number[]) : [Number(c.data)];
    inputs.forEach((input, i) => {
      input.hidden = i === 1 && !o.range;
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
      input.value = String(values[i] ?? values[0]);
      input.setAttribute('aria-label', `${o.label ?? '値'}${o.range ? (i ? ' 上限' : ' 下限') : ''}`);
      input.setAttribute('aria-valuetext', `${input.value}${o.unit ?? ''}`);
      setName(input, o, o.range ? i : undefined);
      input.disabled = !!o.disabled || !!o.readOnly || min === max || (i === 1 && !o.range);
    });
    read.replaceChildren(document.createTextNode(values.join(' – ')));
    const small = document.createElement('small');
    small.textContent = o.unit ?? '';
    read.append(small);
    q(root, '[data-min]').textContent = `${min}${o.unit ?? ''}`;
    q(root, '[data-max]').textContent = `${max}${o.unit ?? ''}`;
    q(root, '[data-step]').textContent = `±${step}`;
    const percentage = (v: number) => (max > min ? (100 * (v - min)) / (max - min) : 0);
    root.style.setProperty('--ff-start', `${o.range ? percentage(values[0]) : 0}%`);
    root.style.setProperty('--ff-end', `${percentage(values.at(-1)!)}%`);
    root.dataset.range = String(!!o.range);
    const hi = percentage(values.at(-1)!) / 100,
      lo = o.range ? percentage(values[0]) / 100 : 0;
    root.style.setProperty('--level', String(hi - lo));
    marks.forEach((mark, i) => {
      const x = i / 32,
        dist = Math.min(Math.abs(x - hi), o.range ? Math.abs(x - lo) : 1);
      mark.style.setProperty('--near', Math.exp(-72 * dist * dist).toFixed(3));
      mark.classList.toggle('on', x >= lo && x <= hi);
    });
  };
  // Keep the full physical travel for both native thumbs. Clamp only the committed value.
  function change(index: number, n: number) {
    if (!c.options.range) {
      c.send(n);
      return;
    }
    const next = [...(c.data as number[])];
    next[index] = index ? Math.max(n, next[0]) : Math.min(n, next[1]);
    c.send(next);
  }
  inputs.forEach((input, index) => c.on(input, 'input', () => change(index, Number(input.value))));
  let drag: { pointer: number; index: number } | undefined;
  function at(x: number) {
    const [min, max] = bounds(c.options),
      r = rail.getBoundingClientRect();
    const thumb = parseFloat(getComputedStyle(root).getPropertyValue('--handle')) || 32;
    const ratio = Math.max(0, Math.min(1, (x - r.left - thumb / 2) / Math.max(1, r.width - thumb)));
    return min + ratio * (max - min);
  }
  c.on(rail, 'pointerdown', (event) => {
    const e = event as PointerEvent;
    if (!c.options.range || inputs[0].disabled || e.button !== 0 || !e.isPrimary) return;
    const raw = at(e.clientX),
      values = c.data as number[];
    if (e.target instanceof HTMLInputElement && values[0] !== values[1]) return;
    const index =
      values[0] === values[1]
        ? Number(raw >= values[0])
        : Number(Math.abs(raw - values[0]) > Math.abs(raw - values[1]));
    drag = { pointer: e.pointerId, index };
    rail.setPointerCapture(e.pointerId);
    e.preventDefault();
    inputs[index].focus({ preventScroll: true });
    change(index, raw);
  });
  c.on(rail, 'pointermove', (event) => {
    const e = event as PointerEvent;
    if (drag?.pointer === e.pointerId && !inputs[0].disabled) change(drag.index, at(e.clientX));
  });
  c.on(rail, 'lostpointercapture', () => {
    drag = undefined;
  });
  c.sync('initial');
  return c;
}
