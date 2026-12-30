import {escape as h, safeURL, seed, owned, lifecycle, announce, pulse, uniqueItems, type SignatureAPI} from './core.ts';
export interface TimelineItem { id:string; title:string; description?:string; date?:string; dateTime?:string; status?:'done'|'active'|'pending'; href?:string; meta?:string; }
export interface TimelineOptions { items?:TimelineItem[]; label?:string; expanded?:string[]; defaultExpanded?:string[]; disabled?:boolean; onExpandedChange?:(ids:string[])=>void; }
export interface TimelineState { expanded:string[]; count:number; }
export function timelineMarkup(options:TimelineOptions={}) {
 const items=uniqueItems(options.items??[]),expanded=options.expanded??options.defaultExpanded??[];
 return `<section class="sg-timeline"><header class="sg-timeline-head"><span class="sg-kicker">${h(options.label??'履歴')}</span><span class="sg-timeline-count">${String(items.length).padStart(2,'0')}</span></header><ol class="sg-timeline-list">${items.map((item,i)=>`<li class="sg-event" data-event="${h(item.id)}" data-status="${h(item.status??'pending')}" style="--event:${i}"><span class="sg-event-route" aria-hidden="true"><i></i><b></b></span><time class="sg-event-time" ${item.dateTime?`datetime="${h(item.dateTime)}"`:''}>${h(item.date??String(i+1).padStart(2,'0'))}</time><div class="sg-event-main"><details ${expanded.includes(item.id)?'open':''}><summary ${options.disabled?'tabindex="-1" aria-disabled="true"':''}><span class="sg-event-heading">${h(item.title)}</span><span class="sg-event-status">${({done:'完了',active:'進行中',pending:'予定'})[item.status??'pending']}</span><span class="sg-event-chevron" aria-hidden="true">+</span></summary><div class="sg-event-body"><p>${h(item.description??'')}</p>${item.meta?`<span class="sg-event-meta">${h(item.meta)}</span>`:''}${safeURL(item.href)?`<a href="${h(safeURL(item.href))}" class="sg-event-link">詳細を見る <span aria-hidden="true">↗</span></a>`:''}</div></details></div></li>`).join('')}</ol>${items.length?'':'<p class="sg-sub">履歴はまだありません。</p>'}</section>`;
}
export function createTimeline(root:HTMLElement,provided:TimelineOptions={}):SignatureAPI<TimelineOptions,TimelineState>{
 let options=seed(root,provided),items=uniqueItems(options.items??[]),expanded=[...(options.expanded??options.defaultExpanded??[])];
 const life=lifecycle(root),host=owned(root);let painting=false;
 function paint(){painting=true;host.querySelectorAll<HTMLElement>('[data-event]').forEach(e=>{const d=e.querySelector('details')!;d.open=expanded.includes(e.dataset.event!);const sum=d.querySelector('summary')!;sum.tabIndex=options.disabled?-1:0;sum.setAttribute('aria-disabled',String(!!options.disabled));});painting=false;}
 function render(){
 const active=document.activeElement instanceof HTMLElement&&host.contains(document.activeElement)?document.activeElement:null,previous=active?.closest<HTMLElement>('[data-event]'),previousRows=[...host.querySelectorAll<HTMLElement>('[data-event]')],ordinal=previous?previousRows.indexOf(previous):-1,wasHead=!!active&&active===host.querySelector('.sg-timeline-head'),wasLink=active?.closest('a')!==null&&!!active;
 host.innerHTML=timelineMarkup({...options,items,expanded});paint();
 if(!previous&&!wasHead)return;
 const rows=[...host.querySelectorAll<HTMLElement>('[data-event]')],same=rows.find(e=>e.dataset.event===previous?.dataset.event),next=same??rows[Math.min(Math.max(0,ordinal),rows.length-1)],target=options.disabled?null:wasLink&&same?same.querySelector<HTMLElement>('.sg-event-link')??same.querySelector<HTMLElement>('summary'):next?.querySelector<HTMLElement>('summary');
 if(target&&!wasHead)target.focus({preventScroll:true});else{const heading=host.querySelector<HTMLElement>('.sg-timeline-head');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}}
}
 // Move between records without opening them or stealing link keystrokes.
 host.addEventListener('keydown',event=>{
  if(options.disabled||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  const target=event.target;
  if(!(target instanceof HTMLElement)||!target.matches('summary'))return;
  const rows=[...host.querySelectorAll<HTMLElement>('.sg-event summary')];
  const index=rows.indexOf(target);
  const horizontal=target.closest('.sg-timeline-list')!;
  const sideways=horizontal.scrollWidth>horizontal.clientWidth+1;
  const direction=getComputedStyle(horizontal).direction==='rtl'?-1:1;
  let next=index;
  switch(event.key){
   case 'Home':next=0;break;
   case 'End':next=rows.length-1;break;
   case 'ArrowUp':next--;break;
   case 'ArrowDown':next++;break;
   case 'ArrowLeft':if(!sideways)return;next-=direction;break;
   case 'ArrowRight':if(!sideways)return;next+=direction;break;
   default:return;
  }
  event.preventDefault();
  rows[next]?.focus();
 },{signal:life.signal});
 host.addEventListener('click',event=>{const target=(event.target as Element).closest('summary');if(!target)return;if(options.disabled){event.preventDefault();return;}event.preventDefault();const id=target.closest<HTMLElement>('[data-event]')!.dataset.event!;const next=expanded.includes(id)?expanded.filter(x=>x!==id):[...expanded,id];if(options.expanded===undefined)expanded=next;options.onExpandedChange?.(next);paint();pulse(root,'event');announce(root,{expanded:[...expanded],requested:next});},{signal:life.signal});
 // A partially visible native focus target may not trigger browser scrolling.
 // Reveal it inside a horizontal history without scrolling the surrounding page.
 if(!root.matches('[class*="sop-lgc-"]'))host.addEventListener('focusin',event=>{
  const target=event.target instanceof HTMLElement?event.target:null;
  const list=target?.closest<HTMLElement>('.sg-timeline-list');
  if(!target||!list||list.scrollWidth<=list.clientWidth+1)return;
  const view=list.getBoundingClientRect(),box=target.getBoundingClientRect();
  const scale=list.offsetWidth?view.width/list.offsetWidth:1;
  const left=view.left+list.clientLeft*scale,right=left+list.clientWidth*scale;
  const delta=box.left<left?box.left-left:box.right>right?box.right-right:0;
  if(delta)list.scrollBy({left:delta/scale,behavior:'instant'});
 },{signal:life.signal});
 // details/summary retains native keyboard behaviour and can be rendered without JS.
 host.addEventListener('toggle',event=>{if(painting||life.dead)return;const detail=event.target as HTMLDetailsElement;if(detail.tagName!=='DETAILS')return;const id=detail.closest<HTMLElement>('[data-event]')?.dataset.event;if(!id)return;const should=expanded.includes(id);if(detail.open!==should)detail.open=should;},{capture:true,signal:life.signal});
 render();
 return {getState:()=>({expanded:[...expanded],count:items.length}),reset(){if(life.dead)return;if(options.expanded===undefined)expanded=(options.defaultExpanded??[]).filter(id=>items.some(item=>item.id===id));paint();},update(next){if(life.dead)return;const rebuild=next.items!==undefined&&next.items!==options.items||next.label!==undefined&&next.label!==options.label;options={...options,...next};items=uniqueItems(options.items??[]);if(next.expanded)expanded=[...next.expanded];expanded=expanded.filter(id=>items.some(i=>i.id===id));if(rebuild)render();else paint();},destroy:life.destroy,setPaused:life.setPaused};
}
