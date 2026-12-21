import {
  asStrings, createCore, escape, heading, makeOverlay, q, svg, syncHeading, uniqueId,
  type Core, type FoundationConfig, type FoundationController, type FoundationOptions, type FoundationValue,
} from './core.ts';

/** Keep dates as local calendar values; UTC conversion would change the selected day. */
export function parseDate(text: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return null;
  const year = Number(match[1]), month = Number(match[2]) - 1, day = Number(match[3]);
  const date = new Date(year, month, day, 12);
  if (year < 100) date.setFullYear(year);
  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day ? date : null;
}

export const dateText = (date: Date): string =>
  `${String(date.getFullYear()).padStart(4, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export function validDate(text: string, options: FoundationOptions): boolean {
  return !!parseDate(text) && (!options.minDate || text >= options.minDate) &&
    (!options.maxDate || text <= options.maxDate) && !options.isDateDisabled?.(text);
}

const pad = (value: number): string => String(value).padStart(2, '0');
const nowTime = (): string => { const now = new Date(); return `${pad(now.getHours())}:${pad(now.getMinutes())}`; };

export function parseTime(text: string): string | null {
  const raw = text.trim(), digits = /^\d{4}$/.test(raw) ? `${raw.slice(0, 2)}:${raw.slice(2)}` : raw;
  const match = /^(\d{1,2}):(\d{2})$/.exec(digits);
  if (!match) return null;
  const hour = Number(match[1]), minute = Number(match[2]);
  return hour < 24 && minute < 60 ? `${pad(hour)}:${pad(minute)}` : null;
}

function enteredDate(text: string): string {
  const raw = text.trim();
  return /^\d{8}$/.test(raw) ? `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6)}` : raw;
}

function enteredDateTime(text: string): string | null {
  const raw = text.trim(), digits = raw.replace(/\D/g, '');
  const normalized = digits.length === 12
    ? `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}T${digits.slice(8, 10)}:${digits.slice(10)}`
    : raw.replace(' ', 'T');
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{1,2}:\d{2})$/.exec(normalized);
  const time = match ? parseTime(match[2]) : null;
  return match && time ? `${match[1]}T${time}` : null;
}

function normalizeDate(value: FoundationValue, options: FoundationOptions): FoundationValue {
  if (options.mode === 'time') return parseTime(String(value ?? '')) ?? '';
  if (options.mode === 'datetime') {
    const text = enteredDateTime(String(value ?? ''));
    return text && validDate(text.slice(0, 10), options) ? text : '';
  }
  const dates = asStrings(value).map(enteredDate).filter(day => validDate(day, options));
  return options.mode === 'range' ? dates.slice(0, 2).sort() : dates[0] ?? '';
}

export function renderDateFields(options: FoundationOptions): string {
  const mode = options.mode ?? 'date', range = mode === 'range';
  const placeholder = mode === 'time' ? 'HH:mm' : mode === 'datetime' ? 'YYYY-MM-DDTHH:mm' : 'YYYY-MM-DD';
  const label = escape(options.label ?? '日時を選択');
  return `<div class="ff-date-fields"><input data-date="0" type="text" inputmode="numeric" autocomplete="off" placeholder="${placeholder}" aria-label="${label}" aria-haspopup="dialog" aria-expanded="false"><span data-date-separator ${range ? '' : 'hidden'}>—</span><input data-date="1" type="text" inputmode="numeric" autocomplete="off" placeholder="YYYY-MM-DD" aria-label="${label} 終了日" aria-haspopup="dialog" aria-expanded="false" ${range ? '' : 'hidden'}><button type="button" data-calendar-toggle class="ff-icon-button" aria-label="${mode === 'time' ? '時刻を選択' : 'カレンダーを開く'}">${svg(mode === 'time' ? 'clock' : 'calendar')}</button></div>`;
}

export function renderTimePicker(): string {
  return `<div class="ff-time-picker" data-time-picker hidden><div class="ff-time-heading"><span>TIME / 24H</span><strong data-time-reading>--:--</strong></div><div class="ff-time-columns"><div class="ff-time-group"><span class="ff-time-column-label" aria-hidden="true">時 / HOUR</span><div class="ff-time-column" data-time-hours role="listbox" aria-label="時" tabindex="0"></div></div><div class="ff-time-group"><span class="ff-time-column-label" aria-hidden="true">分 / MINUTE</span><div class="ff-time-column" data-time-minutes role="listbox" aria-label="分" tabindex="0"></div></div></div></div>`;
}

export function renderDate(options: FoundationOptions): string {
  return heading(options) + renderDateFields(options) +
    `<div class="ff-floating ff-calendar" data-calendar hidden><div class="ff-calendar-date" data-calendar-date ${options.mode === 'time' ? 'hidden' : ''}><header class="ff-calendar-header"><button type="button" data-month="-1" aria-label="前の月">‹</button><strong data-month-title aria-live="polite"></strong><button type="button" data-month="1" aria-label="次の月">›</button></header><div class="ff-weekdays" aria-hidden="true">${['月', '火', '水', '木', '金', '土', '日'].map(day => `<span>${day}</span>`).join('')}</div><div class="ff-calendar-grid" data-calendar-grid role="grid" aria-label="日付を選択"></div></div>${renderTimePicker()}<footer><button type="button" data-today>今日</button><span>LOCAL DATE</span><button type="button" data-date-clear>クリア</button></footer></div><span class="ff-date-message" data-date-message role="status"></span>`;
}

export interface DateMotion {
  sync(options: FoundationOptions, values: string[]): void;
  show(): void;
  hide(): void;
  turn(direction: number): void;
  layout(): void;
  destroy(): void;
}

export interface DatePresentation {
  render?: (options: FoundationOptions) => string;
  motion?: (root: HTMLElement, panel: HTMLElement, controller: Core) => DateMotion;
}

/** Shared value and interaction engine for the standard and CONTINUUM calendar skins. */
const weekdays = '月火水木金土日';
const weekIndex = (date: Date) => (date.getDay() + 6) % 7;
// ISO date-only strings represent UTC midnight. Count calendar days even across DST.
const spanDays = (a: string,b: string) => Math.abs(Date.parse(b) - Date.parse(a)) / 86400000 + 1;
function spanLabel(a: string, b: string) {
  return `${spanDays(a,b)}日間`;
}

// Only formatted date parts and numeric geometry enter the artwork. The input
// remains native and the entire illustrated face is a second calendar trigger.
const covers = new Set([
  'aperture','aurora','copper','lunette','orbit-date','prism','mercury','tide','instrument-date','signal-box',
  'ceramic','desk-blotter','folio-date','letterpress-month','perpetual-desk','petal-month','receipt-date','velvet','appointment-card',
]);
const clocks = new Set(['botanical','dial-caption','slotted-time']);
const monthNames = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
function calendarCover(style:string,date:Date|null,time:string) {
  const day = date?.getDate() ?? 1, month = date?.getMonth() ?? 0;
  const count = date ? new Date(date.getFullYear(),month+1,0).getDate() : 31;
  const [h,m] = time.split(':').map(Number);
  const fraction = date ? (day-1)/count : (h*60+m)/1440;
  const angle = fraction*360;
  const weekday = date ? weekdays[weekIndex(date)]+'曜日' : '';
  const title = date ? `${monthNames[month]}  /  ${date.getFullYear()}` : h<12 ? 'AM' : 'PM';
  const ticks = (n:number,r:number,major:number) => Array.from({length:n},(_,i)=>
    `<path transform="rotate(${i*360/n})" d="M0 -${r}v${i%major?3:8}" opacity="${i%major?.45:1}"/>`).join('');
  const svg = (body:string,box='-60 -60 120 120') =>
    `<svg aria-hidden="true" viewBox="${box}" fill="none" stroke="currentColor" stroke-width="1">${body}</svg>`;
  const repeat = (n:number,fn:(i:number)=>string) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const numeral = `<b>${date?pad(day):time}</b>`;
  const label = `<span>${title}</span>`;
  const caption = `<small>${weekday}${date && time && !['appointment-card','prism','signal-box'].includes(style)?' · '+time:''}</small>`;
  const type = `<span class="ff-imprint">${label}${numeral}${caption}</span>`;
  switch(style) {
    case 'aperture':
      return type+svg(`<circle r="56"/>${ticks(48,52,4)}<g transform="rotate(${angle})">${repeat(8,i=>`<path transform="rotate(${45*i})" d="M-15 -13L-34 18A39 39 0 0 1-37 -11L0 -20Z" fill="currentColor" fill-opacity="${.08+i*.048}"/>`)}<circle cy="-48" r="3" fill="currentColor"/></g>`);
    case 'copper':
      return svg(`${repeat(12,i=>`<ellipse rx="51" ry="23" transform="rotate(${15*i+angle/4})" opacity=".58"/>`)}<circle r="55"/><circle r="17"/><circle cy="-55" r="3" fill="currentColor" transform="rotate(${angle})"/>`)+type;
    case 'orbit-date':
      return svg(`<g transform="rotate(-26)">${repeat(4,i=>`<ellipse rx="${37+i*15}" ry="${12+i*7}" opacity="${.35+i*.17}"/>`)}<circle r="14" fill="currentColor"/><circle cx="${82*Math.cos(angle*Math.PI/180)}" cy="${33*Math.sin(angle*Math.PI/180)}" r="5" fill="currentColor"/></g>`,'-90 -65 180 130')+type;
    case 'aurora':
    case 'tide': {
      const tide = style==='tide';
      if (tide) return type + svg(repeat(13,i=>
        `<path d="M0 ${74+i*3} Q77 ${22+i*6} 162 ${68+i*3} T332 ${38+i*5}" opacity="${1-i*.064}"/>`)+
        `<path transform="translate(${163+fraction*116} 16)" d="M-18 28H18L10 35H-11Z M0 0V25H-13Z M4 8V25H14Z" fill="currentColor"/>`,'0 0 320 105');
      const waves = repeat(16,i=>{
        const y= 24+i*3;
        return `<path d="M-8 ${y} Q55 ${y-30+18*Math.sin(i*.14+angle/50)} 112 ${y} T232 ${y} T352 ${y}" opacity="${.8-i*.036}"/>`;
      });
      return type+svg(`<circle cx="${142+fraction*145}" cy="38" r="16" fill="currentColor" opacity=".88"/>${waves}`,'0 0 320 105');
    }
    case 'lunette': {
      const phase = ((Date.UTC(date!.getFullYear(),month,day)-Date.UTC(2000,0,6))/86400000/29.53059%1+1)%1;
      const width = 36*Math.cos(phase*Math.PI*2);
      return svg(`<circle r="47" stroke-dasharray="1 4"/><circle r="36" opacity=".4"/><path d="M0 -36A36 36 0 0 ${phase<.5?1:0} 0 36A${Math.abs(width)} 36 0 0 ${(width>0)===(phase>=.5)?1:0} 0 -36" fill="currentColor"/>`)+type;
    }
    case 'mercury':
    case 'instrument-date':
      return `<span class="ff-instrument">${label}${numeral}${caption}</span>`+svg(repeat(count,i=>{
        const x=5+i*290/(count-1);
        const size=style==='mercury'?6+24*Math.exp(-((i-day+1)**2)/13):i%5===0?21:9;
        return `<path d="M${x} 36v-${i===day-1?35:size}" stroke-width="${i===day-1?4:1.5}" opacity="${i===day-1?1:.5}"/>`;
      }),'0 0 300 40');
    case 'botanical':
      return type+svg(`<path d="M-42 55Q-18 -29 41 -49"/>${repeat(7,i=>`<path transform="translate(${-37+i*10} ${42-i*14}) rotate(${i%2?-46:63})" d="M0 0Q-19 -21 0 -38Q17 -16 0 0" fill="currentColor" opacity="${.2+((i+h)%7)/10}"/>`)}`);
    case 'dial-caption':
      return svg(`<circle r="57"/>${ticks(60,52,5)}<path d="M0 0V-25" transform="rotate(${h*30+m/2})" stroke-width="4"/><path d="M0 5V-43" transform="rotate(${m*6})" stroke-width="2"/><circle r="3" fill="currentColor"/>`)+type;
    case 'slotted-time':
      return `<span class="ff-drums">${time.split('').map(c=>c===':'?':':`<b>${c}</b>`).join('')}</span>`;
    case 'prism':
      return svg(repeat(8,i=>`<path d="M0 -54L48 33H-48Z" transform="rotate(${angle*.12+i*4}) scale(${1-i*.08})" opacity="${1-i*.08}"/>`))+
        `<span class="ff-imprint">${label}<b>${time}</b><small>${month+1}月${day}日　${weekday}</small></span>`;
    case 'signal-box':
      return `<span class="ff-imprint">${label}<b>${time}</b><small>${month+1}月${day}日　${weekday}</small></span>`+
        svg(`<rect x="-22" y="-55" width="44" height="110" rx="21"/>${repeat(3,i=>`<circle cy="${i*33-33}" r="12" fill="currentColor" opacity="${Math.floor(h/8)===i?1:.16}"/>`)}`);
    case 'appointment-card':
      return `<span class="ff-imprint">${label}<b>${month+1} / ${day}</b>${caption}</span><span class="ff-admit">${h<12?'AM':'PM'}<b>${time}</b></span>`;
    case 'velvet':
    case 'receipt-date':
      return `<span class="ff-stub">${label}${numeral}</span><span class="ff-admit">${caption}${time?`<b>${time}</b>`:''}${svg(repeat(32,i=>`<path d="M${i*4+2} 0v22" stroke-width="${1+(i*day%7)%3}"/>`),'0 0 128 22')}</span>`;
    case 'petal-month':
    case 'ceramic':
      return type+svg(repeat(style==='ceramic'?9:12,i=>style==='ceramic'?
        `<ellipse rx="${9+5*i}" ry="${6+4*i}" transform="rotate(${angle/2+i*7})" opacity=".65"/>`:
        `<ellipse cx="0" cy="-26" rx="13" ry="27" transform="rotate(${angle+30*i})" fill="currentColor" fill-opacity=".09"/>`));
    case 'desk-blotter':
      return type+svg(repeat(count,i=>`<rect x="${(i%7)*14}" y="${Math.floor(i/7)*14}" width="10" height="10" rx="1" fill="currentColor" opacity="${i===day-1?1:i<day?.45:.14}"/>`),'0 0 96 68');
    case 'perpetual-desk':
      return `<span class="ff-drums"><b>${pad(day)[0]}</b><b>${pad(day)[1]}</b></span><span>${label}${caption}</span>`;
    default:
      return `${numeral}<span class="ff-colophon">${label}${caption}</span>`;
  }
}

function dateReadout(controller: Core, id: string, fields: HTMLElement) {
  const face = document.createElement('div');
  face.className = 'ff-readout';
  fields.before(face);
  controller.cleanup(() => face.remove());
  const style = id.replace(/-calendar$/, '');
  const week = ['open-week','stone-grid','folded-month','rail-date','stamp-grid','calendar-placket','index-month'].includes(style);
  const adjust = ['nixie','recessed-date','folio','stitched-planner','lgc-datepickers-lens'].includes(style);
  const ruler = ['instrument-date','signal-box','mercury','tide','rail-date'].includes(style);
  const period = ['blueprint','obsidian','stepped-date','two-leaf'].includes(style);
  const edges = ['receipt-date','perpetual-desk','desk-blotter','letterpress-month'].includes(style);
  const shuttle = ['folded-month','open-week','index-month','stitched-planner'].includes(style);
  const quarters = ['slotted-time','botanical','dial-caption'].includes(style);
  const tools = document.createElement('div');
  tools.className = 'ff-quick-date';
  fields.after(tools);
  controller.cleanup(() => tools.remove());
  let previousTools = '';
  function shortcuts(values: string[], date: Date | null) {
    const {mode,disabled,readOnly} = controller.options;
    const kind = mode === 'time' ? quarters && parseTime(values[0] ?? '') ? 'minutes' : ''
      : mode === 'range' ? period && values.length === 2 ? 'period' : ''
      : !date ? '' : ruler ? 'ruler' : edges ? 'edges' : shuttle ? 'week' : '';
    tools.hidden = !kind;
    if (kind !== previousTools) {
      previousTools = kind;
      tools.dataset.quick = kind;
      tools.replaceChildren();
      if (kind === 'ruler') {
        tools.innerHTML = '<span>01</span><input type="range" min="1" aria-label="月内の日付"><span></span>';
      } else if (kind) {
        const labels = kind === 'minutes' ? ['00','15','30','45'] : kind === 'period' ? ['← 前の期間','次の期間 →']
          : kind === 'edges' ? ['月初','月末'] : ['← 前週','翌週 →'];
        tools.innerHTML = labels.map(label => `<button type="button">${label}</button>`).join('');
      }
    }
    if (!kind) return;
    const locked = !!disabled || !!readOnly;
    if (kind === 'ruler' && date) {
      const track = q<HTMLInputElement>(tools,'input');
      const last = new Date(date);
      last.setMonth(last.getMonth()+1,0);
      track.max = String(last.getDate());
      track.value = String(date.getDate());
      track.style.setProperty('--day-position', ((date.getDate()-1)/(last.getDate()-1)*100)+'%');
      track.disabled = locked;
      track.setAttribute('aria-valuetext', dateText(date));
      q(tools,'span:last-child').textContent = track.max;
      return;
    }
    tools.querySelectorAll('button').forEach((button,i) => {
      if (kind === 'minutes') {
        const time = values[0].slice(0,3) + pad(i*15);
        button.dataset.time = time;
        button.textContent = time;
        button.disabled = locked;
        button.setAttribute('aria-pressed',String(time === values[0]));
      } else if (date) {
        const target = new Date(date);
        if (kind === 'edges') target.setMonth(date.getMonth()+i,i ? 0 : 1);
        else target.setDate(date.getDate() + (i ? 1 : -1) * (kind === 'week' ? 7 : spanDays(values[0],values[1])));
        const keys = [dateText(target)];
        if (kind === 'period') {
          const end = parseDate(values[1])!;
          end.setDate(end.getDate() + (i ? 1 : -1) * spanDays(values[0],values[1]));
          keys.push(dateText(end));
        }
        button.dataset.dates = keys.join(',');
        button.disabled = locked || keys.some(key => !validDate(key,controller.options));
        button.title = keys.join(' 〜 ');
      }
    });
  }
  let previous = '';
  function sync(values: string[]) {
    const { mode, disabled, readOnly } = controller.options;
    const iso = values[0]?.slice(0,10) ?? '';
    const date = parseDate(iso);
    shortcuts(values,date);
    const cover = mode === 'time' ? clocks.has(style) && !!parseTime(iso) :
      mode !== 'range' && !!date && covers.has(style);
    if (cover) {
      face.hidden = false;
      face.dataset.face = 'cover';
      if (previous !== 'cover') face.innerHTML = '<button type="button" data-open-face></button>';
      const button = q<HTMLButtonElement>(face,'button');
      const time = parseTime(mode === 'datetime' ? values[0].slice(11) : mode === 'time' ? iso : '') ?? '';
      const key = values[0];
      if (button.dataset.value !== key) {
        button.dataset.value = key;
        button.innerHTML = calendarCover(style,date,time);
        button.setAttribute('aria-label',key + ' を変更');
      }
      button.disabled = !!disabled || !!readOnly;
      const eyebrow = controller.root.querySelector<HTMLElement>('.ff-heading .ff-eyebrow');
      if (eyebrow) eyebrow.textContent = '';
      previous = 'cover';
      return;
    }
    const design = mode === 'range' ? 'span' : mode === 'time' ? '' : week ? 'week' : adjust ? 'adjust' : '';
    face.hidden = !design || !date;
    const weekday = date ? weekdays[weekIndex(date)] + '曜日' : '';
    const eyebrow = controller.root.querySelector<HTMLElement>('.ff-heading .ff-eyebrow');
    if (eyebrow) eyebrow.textContent = face.hidden ? weekday : '';
    if (face.hidden) { face.replaceChildren(); previous = ''; return; }
    if (previous !== design) {
      face.dataset.face = design;
      face.innerHTML = design === 'week' ?
        Array.from(weekdays, day => `<button type="button" data-pick><small>${day}</small><b></b></button>`).join('') :
        design === 'adjust' ? '<button type="button" data-pick aria-label="前日">−</button><strong></strong><button type="button" data-pick aria-label="翌日">＋</button>' :
        period ? '<button type="button" data-edge="0"></button><strong></strong><button type="button" data-edge="1"></button>' :
        '<strong></strong><small></small>';
      if (design === 'week') {
        const mast = document.createElement('div');
        mast.className = 'ff-week-mast';
        face.prepend(mast);
      }
      previous = design;
    }
    if (!date) return;
    const day = date.getDate(), month = date.getMonth()+1;
    if (design === 'span') {
      const end = parseDate(values[1] ?? '');
      q(face,'strong').textContent = end ? spanLabel(iso,values[1]) : '終了日を選択';
      if (!period) {
        q(face,'small').textContent = end ? weekday + ' → ' + weekdays[weekIndex(end)] + '曜日' : weekday + 'から';
        return;
      }
      face.querySelectorAll<HTMLButtonElement>('[data-edge]').forEach((button,i)=>{
        const value = i ? end : date;
        button.disabled = !!disabled || !!readOnly;
        button.setAttribute('aria-label',(i?'終了日':'開始日') + (value ? dateText(value) : 'を選択'));
        button.innerHTML = value ?
          `<span>${monthNames[value.getMonth()]}</span><b>${pad(value.getDate())}</b><small>${weekdays[weekIndex(value)]}曜日</small>` : '＋';
      });
    } else {
      if (design === 'week') {
        const mast = q(face,'.ff-week-mast');
        mast.innerHTML = `<b>${monthNames[month-1]}</b><span>${date.getFullYear()}</span><strong>${month}月${day}日</strong>`;
      } else {
        q(face,'strong').innerHTML = `<b>${pad(month)}.${pad(day)}</b><small>${weekday}</small>`;
      }
      face.querySelectorAll<HTMLButtonElement>('[data-pick]').forEach((button,i) => {
        const target = new Date(date);
        target.setDate(day + (design === 'week' ? i - weekIndex(date) : i ? 1 : -1));
        const key = dateText(target);
        button.dataset.pick = key;
        button.disabled = !!disabled || !!readOnly || !validDate(key,controller.options);
        if (design === 'week') {
          button.setAttribute('aria-pressed',String(key === iso));
          button.setAttribute('aria-label',key + ' ' + weekdays[i] + '曜日');
          q(button,'b').textContent = String(target.getDate());
        }
      });
    }
  }
  return {face,tools,sync};
}

export function mountDate(
  root: HTMLElement, config: FoundationConfig, options: FoundationOptions = {}, presentation: DatePresentation = {},
): FoundationController {
  const controller = createCore(root, config, options, normalizeDate);
  if (!root.querySelector('[data-calendar]')) root.innerHTML = (presentation.render ?? renderDate)(controller.options);

  const inputs = [q<HTMLInputElement>(root, '[data-date="0"]'), q<HTMLInputElement>(root, '[data-date="1"]')];
  const panel = q<HTMLElement>(root, '[data-calendar]'), grid = q<HTMLElement>(panel, '[data-calendar-grid]');
  const dateFace = q<HTMLElement>(panel, '[data-calendar-date]'), timeFace = q<HTMLElement>(panel, '[data-time-picker]');
  const hours = q<HTMLElement>(panel, '[data-time-hours]'), minutes = q<HTMLElement>(panel, '[data-time-minutes]');
  const toggle = q<HTMLButtonElement>(root, '[data-calendar-toggle]'), status = q<HTMLElement>(root, '[data-date-message]');
  panel.id = uniqueId('sop-calendar');
  panel.setAttribute('role', 'dialog');
  toggle.setAttribute('aria-controls', panel.id);
  toggle.setAttribute('aria-haspopup', 'dialog');
  inputs.forEach(input => input.setAttribute('aria-controls', panel.id));

  const motion = presentation.motion?.(root, panel, controller);
  if (motion) controller.cleanup(() => motion.destroy());
  const readout = dateReadout(controller, config.id, q(root,'.ff-date-fields'));
  controller.on(readout.face, 'click', event => {
    const edge = (event.target as Element).closest<HTMLButtonElement>('[data-edge]');
    if (edge) {
      const end = edge.dataset.edge === '1';
      show(end ? 1 : 0,true,end ? 'end' : 'start');
      returnFocus = edge;
      return;
    }
    const cover = (event.target as Element).closest<HTMLButtonElement>('[data-open-face]');
    if (cover) {
      if (overlay.open) hide(); else { show(); returnFocus = cover; }
      return;
    }
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-pick]');
    if (!button?.dataset.pick || button.disabled) return;
    returnFocus = button;
    chooseDate(button.dataset.pick);
    if (!overlay.open && button.disabled) toggle.focus({preventScroll:true});
  });
  controller.on(readout.face, 'keydown', event => {
    const key = event as KeyboardEvent;
    if (readout.face.dataset.face !== 'week' || key.altKey || key.ctrlKey || key.metaKey) return;
    const buttons = [...readout.face.querySelectorAll<HTMLButtonElement>('[data-pick]:enabled')];
    const index = buttons.indexOf(key.target as HTMLButtonElement);
    if (index < 0) return;
    const positions: Record<string,number> = {ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:buttons.length-1};
    if (typeof positions[key.key] !== 'number') return;
    key.preventDefault();
    buttons[positions[key.key]]?.focus({preventScroll:true});
  });
  function quickSet(value: string | string[]) {
    if (controller.options.disabled || controller.options.readOnly) return;
    draftIndex = null;
    if (overlay.open) hide();
    controller.send(value);
    message();
  }
  controller.on(readout.tools,'click',event => {
    const button = (event.target as Element).closest<HTMLButtonElement>('button:enabled');
    if (button?.dataset.time) quickSet(button.dataset.time);
    const keys = button?.dataset.dates?.split(',');
    if (!keys?.every(key => validDate(key,controller.options))) return;
    quickSet(keys.length > 1 ? keys : keys[0] + (asStrings(controller.data)[0]?.slice(10) ?? ''));
  });
  // Keyboard steps skip unavailable days without changing the calendar month.
  controller.on(readout.tools,'keydown',event => {
    const key = event as KeyboardEvent;
    const track = key.target as HTMLInputElement;
    if (track.type !== 'range' || track.disabled || key.altKey || key.metaKey || key.ctrlKey) return;
    const backwards = ['ArrowLeft','ArrowDown','End'].includes(key.key);
    if (!backwards && !['ArrowRight','ArrowUp','Home'].includes(key.key)) return;
    key.preventDefault();
    const value = asStrings(controller.data)[0];
    const step = backwards ? -1 : 1;
    const first = key.key === 'Home' ? 1 : key.key === 'End' ? Number(track.max) : track.valueAsNumber + step;
    for (let day = first; day >= 1 && day <= Number(track.max); day += step) {
      const iso = value.slice(0,8) + pad(day);
      if (validDate(iso,controller.options)) {
        quickSet(iso + value.slice(10));
        break;
      }
    }
  });
  controller.on(readout.tools,'input',event => {
    const track = event.target as HTMLInputElement;
    const value = asStrings(controller.data)[0];
    if (!value) return;
    const day = value.slice(0,8) + pad(track.valueAsNumber);
    if (!validDate(day,controller.options)) {
      readout.sync(asStrings(controller.data));
      return;
    }
    quickSet(day + value.slice(10));
  });
  const first = asStrings(controller.data)[0];
  let cursor = parseDate(first?.slice(0, 10) ?? '') ?? new Date();
  let view = new Date(cursor.getFullYear(), cursor.getMonth(), 1, 12);
  let rangeTarget: 'start' | 'end' | 'sequence' = 'sequence';
  let returnFocus: HTMLElement = toggle;
  let draftIndex: number | null = null;
  const overlay = makeOverlay(controller, panel, toggle, 'bottom', q<HTMLElement>(root, '.ff-date-fields'), undefined, () => hide(), readout.tools);
  let lastMode = controller.options.mode ?? 'date';

  // Keep the month index in the same footprint as the six weeks. Browsing
  // never commits a value, including when a range selection is half finished.
  const heading = q<HTMLElement>(dateFace,'[data-month-title]');
  const switcher = document.createElement('button');
  switcher.type = 'button';
  switcher.className = 'ff-month-switch';
  switcher.setAttribute('aria-expanded','false');
  heading.replaceChildren(switcher);
  const months = document.createElement('div');
  months.className = 'ff-month-index';
  months.id = panel.id + '-months';
  months.hidden = true;
  switcher.setAttribute('aria-controls',months.id);
  dateFace.append(months);
  controller.cleanup(() => {months.remove(); switcher.remove();});
  let year = view.getFullYear();
  function monthHeading() {
    const expanded = !months.hidden;
    dateFace.toggleAttribute('data-browsing',expanded);
    switcher.setAttribute('aria-expanded',String(expanded));
    switcher.textContent = expanded ? year + '年' : `${view.getFullYear()} / ${pad(view.getMonth()+1)}`;
    switcher.setAttribute('aria-label',switcher.textContent + (expanded ? ' 日付に戻る' : ' 年月を選択'));
    for (const arrow of dateFace.querySelectorAll<HTMLButtonElement>('[data-month]')) {
      arrow.setAttribute('aria-label',(arrow.dataset.month === '1' ? '次の' : '前の') + (expanded ? '年' : '月'));
    }
  }
  function paintMonths() {
    monthHeading();
    const selected = asStrings(controller.data).map(value=>value.slice(0,7));
    months.innerHTML = Array.from({length:12},(_,i)=>{
      const key = String(year).padStart(4,'0') + '-' + pad(i+1);
      const current = view.getFullYear() === year && view.getMonth() === i;
      const blocked = (controller.options.minDate ?? '').slice(0,7) > key ||
        !!controller.options.maxDate && controller.options.maxDate.slice(0,7) < key;
      return `<button type="button" data-jump="${i}" aria-label="${year}年${i+1}月" aria-pressed="${current}" ${blocked?'disabled':''}><b>${pad(i+1)}</b><small>${['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][i]}</small>${selected.includes(key)?'<i></i>':''}</button>`;
    }).join('');
  }
  function closeMonths() {
    if (months.hidden) return;
    months.hidden = true;
    monthHeading();
  }
  controller.on(switcher,'click',()=>{
    if (!months.hidden) { closeMonths(); return; }
    months.hidden = false;
    year = view.getFullYear();
    paintMonths();
    months.querySelector<HTMLElement>('[aria-pressed=true]:enabled')?.focus({preventScroll:true});
  });
  controller.on(months,'click',event=>{
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-jump]:enabled');
    if (!button) return;
    const target = new Date(year,Number(button.dataset.jump),1,12);
    const direction = target < view ? -1 : 1;
    const day = cursor.getDate();
    cursor = new Date(target);
    cursor.setDate(Math.min(day,new Date(year,target.getMonth()+1,0).getDate()));
    view = target;
    closeMonths();
    paint();
    motion?.turn(direction);
    (grid.querySelector<HTMLElement>('[tabindex="0"]:enabled') ?? switcher).focus({preventScroll:true});
  });
  controller.on(months,'keydown',event=>{
    const key = event as KeyboardEvent;
    const deltas:Record<string,number> = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3};
    const delta = deltas[key.key];
    if (!delta) return;
    key.preventDefault();
    for (let index = Number((key.target as HTMLElement).dataset.jump)+delta; index>=0 && index<12; index+=delta) {
      const button = months.querySelector<HTMLButtonElement>(`[data-jump="${index}"]:enabled`);
      if (button) {button.focus();break;}
    }
  });

  function message(text = '', index?: number): void {
    status.textContent = text;
    if (index !== undefined) {
      inputs[index].setCustomValidity(text);
      inputs[index].setAttribute('aria-invalid', String(!!text));
    }
  }

  function syncExpanded(): void {
    inputs.forEach(input => input.setAttribute('aria-expanded', String(overlay.open)));
  }

  function hide(restoreFocus = false): void {
    closeMonths();
    overlay.hide(); motion?.hide(); syncExpanded();
    if (restoreFocus) (returnFocus.isConnected && !returnFocus.closest('[hidden]') ? returnFocus : toggle).focus({preventScroll:true});
  }

  function timeValue(): string {
    const raw = String(controller.data ?? '');
    return parseTime(controller.options.mode === 'datetime' ? raw.split('T')[1] ?? '' : raw) ?? '12:00';
  }

  function paintTime(): void {
    const [selectedHour, selectedMinute] = timeValue().split(':').map(Number);
    const make = (kind: 'hour' | 'minute', count: number, selected: number) =>
      Array.from({ length: count }, (_, number) => `<button type="button" role="option" tabindex="-1" id="${panel.id}-${kind}-${number}" data-time-${kind}="${number}" aria-selected="${number === selected}">${pad(number)}</button>`).join('');
    for (const [list,kind,count,selected] of [[hours,'hour',24,selectedHour],[minutes,'minute',60,selectedMinute]] as const) {
      if (!list.childElementCount) list.innerHTML = make(kind,count,selected);
      else if (list.children[selected].getAttribute('aria-selected') !== 'true') {
        list.querySelector('[aria-selected=true]')?.setAttribute('aria-selected','false');
        list.children[selected].setAttribute('aria-selected','true');
      }
    }
    hours.setAttribute('aria-activedescendant', `${panel.id}-hour-${selectedHour}`);
    minutes.setAttribute('aria-activedescendant', `${panel.id}-minute-${selectedMinute}`);
    q(panel, '[data-time-reading]').textContent = `${pad(selectedHour)}:${pad(selectedMinute)}`;
  }

  function alignTimeLists(): void {
    for (const list of [hours, minutes]) {
      const selected = list.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!selected) continue;
      const viewport = list.getBoundingClientRect(), option = selected.getBoundingClientRect();
      const top = option.top - viewport.top + list.scrollTop;
      list.scrollTop = Math.max(0, top - (list.clientHeight - selected.clientHeight) / 2);
    }
  }

  function paintCalendar(): void {
    const restore = grid.contains(document.activeElement);
    const start = new Date(view.getFullYear(), view.getMonth(), 1, 12);
    const offset = (start.getDay() + 6) % 7;
    const values = asStrings(controller.data).map(value => value.slice(0, 10));
    const today = dateText(new Date());
    monthHeading();
    grid.innerHTML = Array.from({ length: 6 }, (_, row) =>
      `<div role="row">${Array.from({ length: 7 }, (_, column) => {
        const day = new Date(start);
        day.setDate(1 - offset + row * 7 + column);
        const text = dateText(day), enabled = validDate(text, controller.options);
        const selected = values.includes(text), between = values.length === 2 && text > values[0] && text < values[1];
        return `<span role="gridcell" aria-selected="${selected}"><button type="button" data-day="${text}" tabindex="${text === dateText(cursor) ? 0 : -1}" aria-label="${text}" ${text === today ? 'aria-current="date"' : ''} ${enabled ? '' : 'disabled'} data-outside="${day.getMonth() !== view.getMonth()}" data-selected="${selected}" data-between="${between}">${day.getDate()}</button></span>`;
      }).join('')}</div>`).join('');
    if (!grid.querySelector('button[tabindex="0"]:not(:disabled)')) grid.querySelector<HTMLButtonElement>('button:not(:disabled)')?.setAttribute('tabindex', '0');
    if (controller.options.mode === 'range') previewRange();
    if (restore && overlay.open) grid.querySelector<HTMLElement>('button[tabindex="0"]:not(:disabled)')?.focus();
  }

  function paint(): void {
    const mode = controller.options.mode ?? 'date';
    q<HTMLButtonElement>(panel,'[data-today]').disabled = mode !== 'time' && !validDate(dateText(new Date()),controller.options);
    dateFace.hidden = mode === 'time';
    timeFace.hidden = mode !== 'time' && mode !== 'datetime';
    if (!dateFace.hidden) paintCalendar();
    if (!timeFace.hidden) paintTime();
    overlay.position();
    if (overlay.open && !timeFace.hidden) alignTimeLists();
    motion?.layout();
  }

  function show(field = 0, focusPanel = true, target: 'start' | 'end' | 'sequence' = 'sequence'): void {
    if (controller.options.disabled || controller.options.readOnly) return;
    rangeTarget = target;
    returnFocus = focusPanel ? toggle : inputs[field];
    const chosen = parseDate(asStrings(controller.data)[field]?.slice(0, 10) ?? '');
    if (chosen) { cursor = chosen; view = new Date(chosen.getFullYear(), chosen.getMonth(), 1, 12); }
    paint();
    if (!overlay.open) { overlay.show(); if (overlay.open) motion?.show(); }
    else overlay.position();
    syncExpanded();
    if (!overlay.open) return;
    if (!timeFace.hidden) alignTimeLists();
    if (focusPanel) {
      if (controller.options.mode === 'time') hours.focus();
      else grid.querySelector<HTMLElement>('[tabindex="0"]:not(:disabled)')?.focus();
    }
  }

  function chooseDate(text: string): void {
    if (controller.options.disabled || controller.options.readOnly || !validDate(text, controller.options)) return;
    cursor = parseDate(text)!;
    view = new Date(cursor.getFullYear(), cursor.getMonth(), 1, 12);
    const mode = controller.options.mode ?? 'date';
    if (mode === 'range') {
      const old = asStrings(controller.data);
      let next: string[];
      let completed = false;
      if (rangeTarget === 'start' && old.length === 2) { next = [text, old[1]].sort(); completed = true; }
      else if (rangeTarget === 'end' && old[0]) { next = [old[0], text].sort(); completed = true; }
      else if (old.length === 1) { next = [old[0], text].sort(); completed = true; }
      else { next = [text]; rangeTarget = 'end'; }
      draftIndex = null;
      controller.send(next);
      message();
      if (completed) hide(true);
      else paint();
      return;
    }
    if (mode === 'datetime') {
      draftIndex = null;
      controller.send(`${text}T${timeValue()}`);
      message();
      paint();
      if (overlay.open) hours.focus();
      return;
    }
    draftIndex = null;
    controller.send(text);
    message();
    hide(true);
  }

  function chooseTime(kind: 'hour' | 'minute', number: number, finish = false): void {
    if (controller.options.disabled || controller.options.readOnly) return;
    const [hour, minute] = timeValue().split(':').map(Number);
    const time = `${pad(kind === 'hour' ? number : hour)}:${pad(kind === 'minute' ? number : minute)}`;
    if (controller.options.mode === 'datetime') {
      const currentDate = String(controller.data ?? '').slice(0, 10);
      const day = validDate(currentDate, controller.options) ? currentDate : dateText(cursor);
      if (!validDate(day, controller.options)) { message('先に選択可能な日付を指定してください。'); return; }
      controller.send(`${day}T${time}`);
    } else controller.send(time);
    draftIndex = null;
    message();
    if (finish && kind === 'minute') hide(true);
    else if (kind === 'hour') minutes.focus();
  }

  function commitField(index: number): void {
    if (controller.options.disabled || controller.options.readOnly) return;
    const raw = inputs[index].value.trim(), mode = controller.options.mode ?? 'date';
    if (!raw) {
      if (controller.options.required) { message('値を入力してください。', index); return; }
      draftIndex = null;
      if (mode === 'range') controller.send(asStrings(controller.data).filter((_, position) => position !== index));
      else controller.send('');
      message('', index);
      return;
    }
    const text = mode === 'time' ? parseTime(raw) : mode === 'datetime' ? enteredDateTime(raw) : enteredDate(raw);
    const valid = !!text && (mode === 'time' || (mode === 'datetime' ? validDate(text.slice(0, 10), controller.options) : validDate(text, controller.options)));
    if (!valid) { message(mode === 'time' ? 'HH:mm の時刻を入力してください。' : '選択可能な日付を入力してください。', index); return; }
    draftIndex = null;
    message('', index);
    if (mode === 'range') {
      const next = asStrings(controller.data);
      next[index] = text!;
      controller.send(next.filter(Boolean));
    } else controller.send(text!);
  }

  controller.sync = reason => {
    const nextMode = controller.options.mode ?? 'date';
    if (nextMode !== lastMode) { hide(); lastMode = nextMode; }
    syncHeading(controller);
    const options = controller.options, mode = options.mode ?? 'date';
    const values = asStrings(controller.data);
    root.dataset.dateMode = mode;
    inputs.forEach((input, index) => {
      input.hidden = index === 1 && mode !== 'range';
      input.type = 'text';
      input.inputMode = 'numeric';
      input.disabled = !!options.disabled || input.hidden;
      input.readOnly = !!options.readOnly;
      input.required = !!options.required;
      input.setAttribute('role', 'combobox');
      input.setAttribute('aria-haspopup', 'dialog');
      input.setAttribute('aria-label', `${options.label ?? '日時'}${mode === 'range' ? index ? ' 終了日' : ' 開始日' : ''}`);
      input.placeholder = mode === 'time' ? 'HH:mm' : mode === 'datetime' ? 'YYYY-MM-DDTHH:mm' : 'YYYY-MM-DD';
      input.maxLength = mode === 'time' ? 5 : mode === 'datetime' ? 16 : 10;
      if (options.name) input.name = mode === 'range' ? `${options.name}[${index}]` : options.name;
      else input.removeAttribute('name');
      if (reason === 'options' || reason === 'reset' || draftIndex !== index) input.value = values[index] ?? '';
      if (reason === 'options' || reason === 'reset' || (reason === 'value' && draftIndex === null)) { input.setCustomValidity(''); input.removeAttribute('aria-invalid'); }
    });
    if (reason === 'options' || reason === 'reset') draftIndex = null;
    q<HTMLElement>(root, '[data-date-separator]').hidden = mode !== 'range';
    toggle.hidden = false;
    toggle.disabled = !!options.disabled || !!options.readOnly;
    toggle.setAttribute('aria-label', mode === 'time' ? '時刻を選択' : mode === 'datetime' ? '日付と時刻を選択' : 'カレンダーを開く');
    toggle.innerHTML = svg(mode === 'time' ? 'clock' : 'calendar');
    q<HTMLButtonElement>(panel, '[data-today]').textContent = mode === 'time' ? '現在時刻' : '今日';
    q<HTMLElement>(panel, 'footer span').textContent = mode === 'time' ? 'LOCAL TIME' : mode === 'datetime' ? 'LOCAL DATE / TIME' : 'LOCAL DATE';
    panel.setAttribute('aria-label', `${options.label ?? '日時'} ${mode === 'time' ? '時刻' : mode === 'datetime' ? '日付と時刻' : 'カレンダー'}の選択`);
    if (options.disabled || options.readOnly) hide();
    if (reason === 'options' || reason === 'reset' || reason === 'value') {
      const selected = parseDate(values[0]?.slice(0, 10) ?? '');
      if (selected) { cursor = selected; view = new Date(selected.getFullYear(), selected.getMonth(), 1, 12); }
    }
    readout.sync(values);
    motion?.sync(options, values);
    syncExpanded();
    // show() paints before opening. Scrubbing a closed date control should
    // never rebuild 42 dates and 84 time options per pointer update.
    if (overlay.open || reason !== 'value') paint();
  };

  inputs.forEach((input, index) => {
    controller.on(input, 'input', () => { draftIndex = index; message('', index); });
    controller.on(input, 'change', () => commitField(index));
    controller.on(input, 'click', () => show(index, false, index === 0 ? 'start' : 'end'));
    controller.on(input, 'keydown', event => {
      const key = event as KeyboardEvent;
      if (key.key === 'Enter') { key.preventDefault(); commitField(index); if (input.validity.valid) hide(true); }
      if (key.key === 'ArrowDown' && key.altKey) { key.preventDefault(); show(index, true, index === 0 ? 'start' : 'end'); }
    });
  });

  controller.on(toggle, 'click', () => overlay.open ? hide() : show(0, true, 'sequence'));
  // A preview never writes to the inputs or emits a selection.
  function previewRange(target?: Element | null) {
    const dates = asStrings(controller.data);
    const anchor = dates.length === 1 || rangeTarget === 'end' ? dates[0] : rangeTarget === 'start' ? dates[1] : '';
    const hover = target?.closest<HTMLElement>('[data-day]:enabled')?.dataset.day;
    const bounds = anchor && hover ? [anchor, hover].sort() : null;
    grid.querySelectorAll<HTMLElement>('[data-day]').forEach(day => {
      const key = day.dataset.day!;
      day.toggleAttribute('data-preview', !!bounds && key >= bounds[0] && key <= bounds[1]);
    });
    q(panel,'footer span').textContent = bounds ? spanLabel(bounds[0],bounds[1]) :
      dates.length === 1 ? '終了日を選択' : dates.length === 2 ? spanLabel(dates[0],dates[1]) : '開始日を選択';
  }
  for (const type of ['pointerover','focusin','pointerleave','focusout']) {
    controller.on(grid,type,event => {
      if (controller.options.mode !== 'range') {
        const day = type === 'pointerleave' || type === 'focusout' ? null :
          parseDate((event.target as Element).closest<HTMLElement>('[data-day]:enabled')?.dataset.day ?? '');
        const label = q(panel,'footer span');
        label.textContent = day ? `${day.getMonth()+1}月${day.getDate()}日 (${weekdays[weekIndex(day)]})` : '日付を選択';
        return;
      }
      previewRange(type === 'pointerleave' || type === 'focusout' ? null : event.target as Element);
    });
  }
  controller.on(grid, 'click', event => {
    const day = (event.target as Element).closest<HTMLElement>('[data-day]');
    if (day) chooseDate(day.dataset.day!);
  });
  panel.querySelectorAll<HTMLButtonElement>('[data-month]').forEach(button => controller.on(button, 'click', () => {
    const direction = Number(button.dataset.month);
    if (!months.hidden) {
      year = Math.min(9999,Math.max(100,year + direction));
      paintMonths();
      return;
    }
    view = new Date(view.getFullYear(), view.getMonth() + direction, 1, 12);
    cursor = new Date(view);
    paint();
    motion?.turn(direction);
  }));
  controller.on(grid, 'keydown', event => {
    const key = event as KeyboardEvent;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(key.key)) return;
    key.preventDefault();
    const day = parseDate((key.target as HTMLElement).dataset.day ?? '') ?? cursor;
    const weekday = (day.getDay() + 6) % 7;
    const delta: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -weekday, End: 6 - weekday };
    if (key.key === 'PageUp' || key.key === 'PageDown') { day.setDate(1); day.setMonth(day.getMonth() + (key.key === 'PageUp' ? -1 : 1)); }
    else day.setDate(day.getDate() + delta[key.key]);
    const direction = ['ArrowLeft', 'ArrowUp', 'Home', 'PageUp'].includes(key.key) ? -1 : 1;
    let attempts = 0;
    while (!validDate(dateText(day), controller.options) && attempts++ < 366) day.setDate(day.getDate() + direction);
    if (!validDate(dateText(day), controller.options)) return;
    const previousMonth = view.getMonth();
    cursor = day;
    view = new Date(day.getFullYear(), day.getMonth(), 1, 12);
    if (view.getMonth() !== previousMonth) {
      paint();
      motion?.turn(direction);
    } else {
      // Preserve the focus target and uninterrupted hover/preview transitions.
      grid.querySelectorAll<HTMLElement>('[data-day]').forEach(button => {
        button.tabIndex = button.dataset.day === dateText(cursor) ? 0 : -1;
      });
    }
    grid.querySelector<HTMLElement>(`[data-day="${dateText(cursor)}"]`)?.focus();
  });
  controller.on(timeFace, 'click', event => {
    const option = (event.target as Element).closest<HTMLElement>('[data-time-hour],[data-time-minute]');
    if (!option) return;
    const kind = option.hasAttribute('data-time-hour') ? 'hour' : 'minute';
    chooseTime(kind, Number(option.dataset[kind === 'hour' ? 'timeHour' : 'timeMinute']), true);
  });
  controller.on(timeFace, 'keydown', event => {
    const key = event as KeyboardEvent;
    const list = (key.target as Element).closest<HTMLElement>('[data-time-hours],[data-time-minutes]');
    if (!list) return;
    const kind = list === hours ? 'hour' : 'minute', limit = kind === 'hour' ? 24 : 60;
    if (key.key === 'Enter' || key.key === ' ') { key.preventDefault(); if (kind === 'minute') hide(true); else minutes.focus(); return; }
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(key.key)) return;
    key.preventDefault();
    const value = Number(timeValue().split(':')[kind === 'hour' ? 0 : 1]);
    const delta = key.key === 'ArrowUp' ? -1 : key.key === 'ArrowDown' ? 1 : key.key === 'PageUp' ? -5 : 5;
    const next = key.key === 'Home' ? 0 : key.key === 'End' ? limit - 1 : (value + delta + limit) % limit;
    chooseTime(kind, next);
    list.focus();
    list.querySelector<HTMLElement>(`[data-time-${kind}="${next}"]`)?.scrollIntoView({ block: 'nearest' });
  });
  controller.on(q(panel, '[data-today]'), 'click', () => {
    if (controller.options.mode === 'time') { draftIndex = null; controller.send(nowTime()); message(); hide(true); }
    else chooseDate(dateText(new Date()));
  });
  controller.on(q(panel, '[data-date-clear]'), 'click', () => {
    if (controller.options.disabled || controller.options.readOnly) return;
    draftIndex = null;
    controller.send(controller.options.mode === 'range' ? [] : '');
    inputs.forEach((_, index) => message('', index));
    hide(true);
  });
  controller.on(document, 'pointerdown', event => {
    if (overlay.open && !root.contains(event.target as Node)) hide();
  }, { capture: true });
  controller.on(root, 'focusout', event => {
    if (root.contains((event as FocusEvent).relatedTarget as Node | null)) return;
    queueMicrotask(() => { if (!controller.dead && !root.contains(document.activeElement)) hide(); });
  });
  controller.on(document, 'keydown', event => {
    const key = event as KeyboardEvent;
    if (key.key === 'Escape' && overlay.open) {
      key.preventDefault();
      key.stopPropagation();
      if (!months.hidden) {closeMonths(); switcher.focus();} else hide(true);
    }
  }, { capture: true });

  controller.show = () => show(0, true, 'sequence');
  controller.hide = () => hide();
  controller.sync('initial');
  return controller;
}
