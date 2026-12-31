/** Framework-neutral values, lifecycle and escaping for portable foundation parts. */
export type FoundationKind = 'sliders' | 'radios' | 'comboboxes' | 'toasts' | 'hints' | 'progress' | 'loaders' | 'uploads' | 'datepickers' | 'pagination' | 'breadcrumbs' | 'badges' | 'numbers';
export type FoundationValue = number | string | string[] | number[] | File[] | null;
export interface Choice { value: string; label: string; description?: string; badge?: string; icon?: string; group?: string; disabled?: boolean; href?: string; }
export interface Notice { title: string; description?: string; tone?: 'info' | 'success' | 'warning' | 'error'; duration?: number; actionLabel?: string; onAction?: () => void; }
export interface FoundationOptions {
  value?: FoundationValue; defaultValue?: FoundationValue; controlled?: boolean;
  onDataChange?: (value: FoundationValue) => void; onAction?: (value?: string) => void;
  label?: string; description?: string; name?: string; disabled?: boolean; readOnly?: boolean; required?: boolean;
  min?: number; max?: number; step?: number; unit?: string; range?: boolean;
  items?: readonly Choice[]; multiple?: boolean; placeholder?: string; loading?: boolean; error?: string;
  interactive?: boolean; content?: string; placement?: 'top' | 'bottom';
  indeterminate?: boolean; paused?: boolean; totalPages?: number; pageScrubber?: boolean; paginationLayout?: 'inline' | 'anchored'; hrefForPage?: (page: number) => string;
  accept?: string; maxFiles?: number; maxBytes?: number;
  mode?: 'date' | 'range' | 'datetime' | 'time'; minDate?: string; maxDate?: string; isDateDisabled?: (date: string) => boolean;
  duration?: number; maxNotices?: number; removable?: boolean; selectable?: boolean;
}
export interface FoundationConfig extends FoundationOptions { id: string; kind: FoundationKind; variant: string; }
export interface FoundationController {
  getData(): FoundationValue; setData(value: FoundationValue): void; updateFoundation(options: FoundationOptions): void;
  setDisabled(disabled: boolean): void; setPaused(paused: boolean): void; focus(): void; destroy(): void;
  show?: () => void; hide?: () => void; notify?: (notice: Notice) => string; dismiss?: (id?: string) => void;
}
export const escape = (value: unknown): string => String(value ?? '').replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]!));
export const svg = (name = 'spark'): string => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${({spark:'<path d="M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7Z"/>',check:'<path d="m5 12 4 4L19 6"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',chevron:'<path d="m8 5 7 7-7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',file:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v5h4M9 13h6m-6 4h6"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',home:'<path d="m3 11 9-8 9 8M6 9v12h12V9m-8 12v-7h4v7"/>'} as Record<string,string>)[name] ?? '<circle cx="12" cy="12" r="8"/>'}</svg>`;
export const q = <T extends Element = HTMLElement>(root: ParentNode, selector: string): T => { const found = root.querySelector<T>(selector); if (!found) throw new Error(`Missing foundation element: ${selector}`); return found; };
let sequence = 0;
// Independent portable copies must not emit duplicate SVG, input or listbox IDs.
const idScope = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
export const uniqueId = (prefix = 'sop-foundation'): string => `${prefix}-${idScope}-${++sequence}`;
export function clampStep(value: number, min = 0, max = 100, step = 1): number {
  const lo = Number.isFinite(min) ? min : 0, hi = Math.max(lo, Number.isFinite(max) ? max : 100), increment = step > 0 && Number.isFinite(step) ? step : 1;
  const n = Number.isFinite(value) ? value : lo;
  return Number(Math.min(hi, Math.max(lo, lo + Math.round((n - lo) / increment) * increment)).toFixed(10));
}
export function bounds(o: FoundationOptions): [number,number,number] { const min=Number.isFinite(o.min)?o.min!:0; return [min, Math.max(min,Number.isFinite(o.max)?o.max!:100),o.step && o.step>0?o.step:1]; }
export const asStrings = (value: FoundationValue): string[] => Array.isArray(value) ? value.filter((x): x is string => typeof x==='string') : typeof value==='string' && value ? [value] : [];
export function numericValue(value: FoundationValue, options: FoundationOptions): FoundationValue {
  const [min,max,step]=bounds(options);
  if (options.range) { const values=Array.isArray(value)?value:[min,max]; const a=clampStep(Number(values[0]),min,max,step),b=clampStep(Number(values[1]),min,max,step); return [Math.min(a,b),Math.max(a,b)]; }
  return clampStep(Number(value ?? min),min,max,step);
}
export function choiceValue(value: FoundationValue, options: FoundationOptions): FoundationValue {
  const enabled=(options.items ?? []).filter(i=>!i.disabled).map(i=>i.value), valid=asStrings(value).filter(v=>enabled.includes(v));
  return options.multiple ? [...new Set(valid)] : valid[0] ?? (options.required ? enabled[0] ?? '' : '');
}
export interface Core extends FoundationController {
  root: HTMLElement; config: FoundationConfig; options: FoundationOptions; data: FoundationValue; dead: boolean;
  sync: (reason: 'initial'|'value'|'options'|'reset') => void; send(value: FoundationValue): void;
  on<T extends EventTarget>(target:T,type:string,handler:EventListenerOrEventListenerObject,options?:AddEventListenerOptions):void;
  cleanup(fn:()=>void):void;
}
export function createCore(root: HTMLElement, config: FoundationConfig, options: FoundationOptions, normalize: (v: FoundationValue,o:FoundationOptions)=>FoundationValue = v=>v): Core {
  const events=new AbortController(), cleanups:(()=>void)[]=[];
  const merged={...config,...options}; let initial=normalize(options.defaultValue ?? config.defaultValue ?? options.value ?? null,merged);
  const c:Core={root, config, options:merged, data:normalize(options.value ?? initial,merged), dead:false, sync:()=>{},
    getData(){return Array.isArray(c.data)?c.data.slice() as FoundationValue:c.data;},
    setData(value){if(c.dead)return;c.data=normalize(value,c.options);c.sync('value');},
    updateFoundation(next){if(c.dead)return; c.options={...c.options,...next}; if('defaultValue' in next)initial=normalize(next.defaultValue ?? null,c.options); c.data=normalize('value' in next?next.value ?? null:c.data,c.options); c.sync('options');},
    send(value){if(c.dead||c.options.disabled||c.options.readOnly)return;const next=normalize(value,c.options);if(!c.options.controlled)c.data=next;c.options.onDataChange?.(Array.isArray(next)?next.slice() as FoundationValue:next);root.dispatchEvent(new CustomEvent('sop:foundation-change',{bubbles:true,detail:{value:next,kind:config.kind}})); c.sync('value');},
    setDisabled(disabled){c.updateFoundation({disabled});},setPaused(paused){c.updateFoundation({paused});},
    focus(){root.querySelector<HTMLElement>('input:not([type="hidden"]),button,a[href],[tabindex="0"]')?.focus();},
    on(target,type,handler,opts={}){target.addEventListener(type,handler,{...opts,signal:events.signal});},cleanup(fn){cleanups.push(fn);},
    destroy(){if(c.dead)return;c.dead=true;events.abort();for(const fn of cleanups.splice(0))fn();root.removeAttribute('data-foundation-mounted');}
  };
  root.dataset.foundationMounted='true';
  const form=root.closest('form');let resetTimer=0;if(form)c.on(form,'reset',event=>{clearTimeout(resetTimer);resetTimer=window.setTimeout(()=>{if(c.dead||event.defaultPrevented)return;if(!c.options.controlled)c.data=normalize(initial,c.options);c.sync('reset');},0);});c.cleanup(()=>clearTimeout(resetTimer));
  return c;
}
export function heading(o: FoundationOptions): string { return `<div class="ff-heading"><span data-ff-label>${escape(o.label ?? 'Your next detail')}</span><span class="ff-eyebrow" aria-hidden="true">STATE / PLAY</span></div><p class="ff-description" data-ff-description>${escape(o.description)}</p>`; }
export function syncHeading(c:Core):void {const title=c.root.querySelector('[data-ff-label]');if(title)title.textContent=c.options.label??'';const desc=c.root.querySelector('[data-ff-description]');if(desc)desc.textContent=c.options.description??'';c.root.dataset.disabled=String(!!c.options.disabled);c.root.dataset.paused=String(!!c.options.paused);}
export function setName(input:HTMLInputElement,o:FoundationOptions,index?:number):void { if(o.name)input.name=index===undefined?o.name:`${o.name}[${index}]`;else input.removeAttribute('name'); input.disabled=!!o.disabled;input.required=!!o.required; }
/** A detached top-layer panel must not outlive its visible owner, including inside scrollers. */
export function overlayAnchorVisible(anchor:HTMLElement):boolean {
  if(!anchor.isConnected||getComputedStyle(anchor).visibility!=='visible')return false;
  const r=anchor.getBoundingClientRect(),v=window.visualViewport;
  let left=v?.offsetLeft??0,top=v?.offsetTop??0,right=left+(v?.width??innerWidth),bottom=top+(v?.height??innerHeight);
  const inTopLayer=(element:HTMLElement)=>{
    // Unsupported selectors must not break the positioned fallback in older browsers.
    try{return element.matches(':modal,:popover-open');}catch{return false;}
  };
  for(let parent=inTopLayer(anchor)?null:anchor.parentElement;parent;parent=parent.parentElement){
    const style=getComputedStyle(parent),bounds=parent.getBoundingClientRect();
    if(/hidden|clip|auto|scroll/.test(style.overflowX)){left=Math.max(left,bounds.left+parent.clientLeft);right=Math.min(right,bounds.left+parent.clientLeft+parent.clientWidth);}
    if(/hidden|clip|auto|scroll/.test(style.overflowY)){top=Math.max(top,bounds.top+parent.clientTop);bottom=Math.min(bottom,bounds.top+parent.clientTop+parent.clientHeight);}
    if(inTopLayer(parent))break;
  }
  return r.width>0&&r.height>0&&r.right>left&&r.left<right&&r.bottom>top&&r.top<bottom;
}
/** Top-layer panel with a fallback. It stays a descendant of the part for style and lifecycle isolation. */
export function makeOverlay(c:Core, panel:HTMLElement, trigger:HTMLElement, placement:'top'|'bottom'='bottom', anchor:HTMLElement=trigger, onOutsideScroll?:()=>void, onAnchorHidden?:()=>void, anchorEnd?:HTMLElement) {
  const listeners=new AbortController();let opened=false,openingAnchor:{left:number;top:number}|undefined;panel.setAttribute('popover','manual');panel.hidden=true;
  function position(){if(!opened)return;if(!overlayAnchorVisible(anchor)){(onAnchorHidden??onOutsideScroll??hide)();return;} const r=anchor.getBoundingClientRect(),v=window.visualViewport;
    const vw=v?.width??window.innerWidth, vh=v?.height??window.innerHeight,offsetX=v?.offsetLeft??0,offsetY=v?.offsetTop??0;
    panel.style.width=Math.min(Math.max(r.width,240),vw-24)+'px';panel.style.maxHeight=Math.max(96,vh-32)+'px';panel.style.setProperty('--ff-overlay-max-height',panel.style.maxHeight);
    if (panel.hasAttribute('data-combo-panel')) {
      const room = Math.max(r.top - offsetY, offsetY + vh - r.bottom) - 20;
      panel.style.setProperty('--ff-overlay-max-height', Math.max(96, room) + 'px');
    }
    // Read the layout height; the opening animation may temporarily scale its visual rect.
    const bottom=anchorEnd && !anchorEnd.hidden ? Math.max(r.bottom,anchorEnd.getBoundingClientRect().bottom) : r.bottom;
    const spaceBelow=offsetY+vh-bottom-12;
    if (panel.hasAttribute('data-calendar')) {
      // Keep the originating control reachable when the date and time
      // lists together exceed the available space on a phone.
      const room = Math.max(r.top-offsetY-12,spaceBelow)-8;
      if (room >= 300) panel.style.maxHeight = Math.min(vh-32,room)+'px';
    }
    const hint=panel.hasAttribute('data-hint-panel');
    if(hint){
      const room=Math.max(spaceBelow,r.top-offsetY-12)-8;
      panel.style.width=Math.min(294,vw-24)+'px';
      panel.style.maxHeight=Math.max(72,room)+'px';
      panel.style.setProperty('--ff-overlay-max-height',panel.style.maxHeight);
    }
    const h=panel.offsetHeight;
    const preferred=hint?c.options.placement??'top':placement;
    const above=preferred==='top'?r.top-offsetY>=h+(hint?20:10):spaceBelow<h+(hint?8:0)&&r.top-offsetY>spaceBelow;
    const left=Math.max(offsetX+12,Math.min(hint?r.left+(r.width-panel.offsetWidth)/2:r.left,offsetX+vw-panel.offsetWidth-12));
    if(hint)panel.style.setProperty('--anchor',Math.min(panel.offsetWidth-16,Math.max(16,r.left+r.width/2-left))+'px');
    panel.style.left=left+'px';panel.style.top=(above?Math.max(offsetY+12,r.top-h-8):Math.max(offsetY+12,Math.min(bottom+8,offsetY+vh-h-12)))+'px';panel.dataset.side=above?'top':'bottom';
  }
  const show=()=>{if(c.dead||c.options.disabled||!overlayAnchorVisible(anchor))return;panel.hidden=false;opened=true;const a=anchor.getBoundingClientRect();openingAnchor={left:a.left,top:a.top};try{panel.showPopover();}catch{/* Older browsers render the same positioned panel. */}position();trigger.setAttribute('aria-expanded',String(opened));};
  const hide=()=>{if(!opened)return;try{panel.hidePopover();}catch{}opened=false;panel.hidden=true;trigger.setAttribute('aria-expanded','false');};
  window.addEventListener('resize',position,{passive:true,signal:listeners.signal});
  document.addEventListener('scroll',event=>{if(!opened)return;if(onOutsideScroll){if(!(event.target instanceof Node&&panel.contains(event.target))&&openingAnchor){const a=anchor.getBoundingClientRect();if(Math.abs(a.left-openingAnchor.left)>.5||Math.abs(a.top-openingAnchor.top)>.5)onOutsideScroll();}}else position();},{passive:true,capture:true,signal:listeners.signal});
  if(window.visualViewport){window.visualViewport.addEventListener('resize',position,{passive:true,signal:listeners.signal});window.visualViewport.addEventListener('scroll',position,{passive:true,signal:listeners.signal});}
  const destroy=()=>{hide();listeners.abort();};c.cleanup(destroy);return {show,hide,position,destroy,get open(){return opened;}};
}
/** Keep animated hint artwork outside the only genuinely scrollable content region. */
export function prepareHintPanel(panel:HTMLElement):HTMLElement {
 let content=panel.querySelector<HTMLElement>(':scope > .ff-hint-content');if(content)return content;
 content=document.createElement('div');content.className='ff-hint-content';
 for(const child of [...panel.children])if(!child.matches('.rs-hint-pointer,.rs-scene,.rs-hint-art'))content.append(child);
 panel.append(content);return content;
}

/** Reveal only inside the listbox. scrollIntoView can also scroll the host page. */
export function revealOption(results: HTMLElement, row: HTMLElement) {
  const box = results.getBoundingClientRect(), item = row.getBoundingClientRect();
  if (item.top < box.top || item.height > box.height) results.scrollTop += item.top - box.top;
  else if (item.bottom > box.bottom) results.scrollTop += item.bottom - box.bottom;
}

/** Visual index follows the filtered list, including disabled entries. */
export function comboIndex(root: HTMLElement, items: number, total: number, message: string) {
  const foot = q(root,'[data-result-count]');
  foot.textContent = message || (items ? items + ' 件　 ↑ ↓ 選択　 Enter 決定' : '検索語を変更してください');
  root.style.setProperty('--matches', String(total && !message ? items / total : 0));
}

/** Move between the real links without intercepting Tab, Enter or browser shortcuts. */
export function breadcrumbKeys(c:Core,panel:HTMLElement):void {
  c.on(panel,'keydown',event=>{
    const e=event as KeyboardEvent;
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const links=Array.from(panel.querySelectorAll<HTMLAnchorElement>('a[href]'));
    const index=links.findIndex(link=>link===document.activeElement);
    if(index<0)return;
    const last=links.length-1;
    switch(e.key){
      case 'Home': links[0].focus();break;
      case 'End': links[last].focus();break;
      case 'ArrowDown': links[index===last?0:index+1].focus();break;
      case 'ArrowUp': links[index===0?last:index-1].focus();break;
      default:return;
    }
    e.preventDefault();
  });
}

/** Scale counts against the largest sibling. Status strings keep their original text. */
export function badgeScale(items:readonly Choice[]){
  const count=(text:string)=>/^\d+$/.test(text)&&Number.isSafeInteger(Number(text))?Number(text):null;
  const peak=items.reduce((max,item)=>Math.max(max,count(item.badge??'')??0),1);
  return (badge:HTMLElement,item:Choice,input?:HTMLInputElement|null)=>{
    const text=item.badge??'';
    const value=count(text);
    badge.hidden=!text;
    badge.dataset.badge=text;
    if(value===null)badge.style.removeProperty('--badge-size');
    else badge.style.setProperty('--badge-size',value/peak*100+'%');
    if(input){
      if(text){
        if(!badge.id)badge.id=uniqueId('badge');
        input.setAttribute('aria-describedby',badge.id);
      }else input.removeAttribute('aria-describedby');
    }
    if(badge.textContent===text)return;
    const changed=!!badge.textContent&&!!text;
    badge.textContent=text;
    if(changed&&!badge.closest('[data-paused=true]')&&!matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)').matches){
      badge.animate([{opacity:.45},{opacity:1}],{duration:190,easing:'ease-out'});
    }
  };
}
