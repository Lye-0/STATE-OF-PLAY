import {createScene} from './scene.ts';
import {escape as h,selectionPlane,preserveItemMotion,updateItemMarkup,icon,art,unique,identity,seed,owned,lifecycle,emit,showPanel,hidePanel,positionPanel,type WorkbenchAPI} from './core.ts';
import {matchItems} from './model.ts';
export interface ContextAction {
 id:string;label:string;description?:string;icon?:string;shortcut?:string;disabled?:boolean;
 kind?:'action'|'checkbox'|'radio'|'separator';group?:string;checked?:boolean;danger?:boolean;children?:ContextAction[];
}
export interface ContextOptions {
 searchable?:boolean;onQueryChange?:(query:string)=>void;hierarchyPreview?:boolean;
 label?:string;targetLabel?:string;targetDescription?:string;items?:ContextAction[];
 /** Bind only to this existing element instead of the demonstration surface. */
 targetElement?:HTMLElement|null;
 disabled?:boolean;checked?:Record<string,boolean>;onCheckedChange?:(id:string,checked:boolean)=>void;
 onAction?:(item:ContextAction,signal:AbortSignal)=>void|boolean|Promise<void|boolean>;onOpenChange?:(open:boolean)=>void;
}
export interface ContextState {query?:string;open:boolean;path:string[];checked:Record<string,boolean>;busy:boolean;lastAction:string|null;error:string;}
export function contextMarkup(options:ContextOptions={},prefix='wb-context'){
 return `<div class="wb-context-target" tabindex="0" aria-label="${h(options.targetLabel??'操作対象。Shift F10でメニューを開く')}">${art('context-target')}<span class="wb-context-object" aria-hidden="true">${icon('file')}<i></i><i></i></span><div class="wb-context-target-copy"><span class="wb-eyebrow">ACTIONS</span><strong>${h(options.targetLabel??'選択したアイテム')}</strong><small>${h(options.targetDescription??'右クリック、Shift F10、または右のボタン')}</small></div><button type="button" class="wb-context-open wb-icon-button" aria-haspopup="menu" aria-expanded="false" aria-controls="${prefix}-menu" aria-label="操作メニューを開く" ${options.disabled?'disabled':''}>${icon('more')}</button></div><div class="wb-context-panel" popover="manual" hidden data-demo-root><p class="wb-context-subject">${h(options.targetLabel??'選択したアイテム')}</p><header class="wb-context-heading"><button type="button" data-menu-back hidden aria-label="親のメニューへ戻る">${icon('chevron')}</button><span>${h(options.label??'操作')}</span><small class="wb-context-key">ESC</small></header><div class="wb-context-search" hidden>${icon('search')}<input type="search" aria-label="メニュー内を検索" placeholder="操作を絞り込む" autocomplete="off"><kbd>/</kbd></div><nav class="wb-context-ancestors" aria-label="メニューの階層" hidden></nav><div role="menu" id="${prefix}-menu" class="wb-context-items" tabindex="-1" aria-label="${h(options.label??'操作')}"></div><p class="wb-context-status" role="status"></p></div><output class="wb-context-result" aria-live="polite"></output>`;
}
export interface ContextLayout {
 position:(panel:HTMLElement,trigger:HTMLElement,items:ContextAction[],nested:boolean)=>boolean;
 dismiss?:(panel:HTMLElement,finish:()=>void)=>void;
}
export function createContextMenu(root:HTMLElement,provided:ContextOptions={},layout?:ContextLayout):WorkbenchAPI<ContextOptions,ContextState>{
 let options=seed(root,provided),items=unique(options.items??[]),isOpen=false,trail:ContextAction[]=[],checked:Record<string,boolean>={...options.checked},busy=false,lastAction:string|null=null,error='';
 function seedChecked(entries:ContextAction[]){for(const a of entries){if(!(a.id in checked))checked[a.id]=!!a.checked;if(a.children)seedChecked(unique(a.children));}}
 seedChecked(items);
 const life=lifecycle(root),host=owned(root),uid=identity('wb-context');host.innerHTML=contextMarkup(options,uid);
 const defaultTarget=host.querySelector<HTMLElement>('.wb-context-target')!;let target=options.targetElement??defaultTarget;
 const opener=host.querySelector<HTMLButtonElement>('.wb-context-open')!,panel=host.querySelector<HTMLElement>('.wb-context-panel')!,menu=host.querySelector<HTMLElement>('[role=menu]')!;
 // Only the source button participates in keyboard navigation and accessibility.
 const preview = getComputedStyle(root).getPropertyValue('--wb-preview').trim()==='1'
   ? document.createElement('div') : null;
 function echo(button:HTMLElement|null){
  if(!preview)return;
  preview.replaceChildren();
  if(!button)return;
  const glyph=button.querySelector('.wb-menu-glyph svg');
  const caption=document.createElement('span');
  caption.textContent=button.querySelector('strong')?.textContent??'';
  const key=button.querySelector('kbd');
  if(glyph)preview.append(glyph.cloneNode(true));
  preview.append(caption);
  if(key)preview.append(key.cloneNode(true));
 }
 function restorePreview(){
  echo(menu.querySelector('[data-menu-action]:focus')??menu.querySelector('[data-menu-action]'));
 }
 if(preview){
  preview.className='wb-action-preview';
  preview.setAttribute('aria-hidden','true');
  menu.before(preview);
  const follow=(e:Event)=>{
   if(!(e.target instanceof Element))return;
   const button=e.target.closest<HTMLElement>('[data-menu-action]');
   if(!button)return;
   if(e instanceof MouseEvent && e.relatedTarget instanceof Node && button.contains(e.relatedTarget))return;
   echo(button);
  };
  menu.addEventListener('focusin',follow,{signal:life.signal});
  menu.addEventListener('pointerover',follow,{signal:life.signal});
  menu.addEventListener('pointerleave',restorePreview,{signal:life.signal});
 }
 let anchor:{left:number;top:number}|undefined;
 let origin:HTMLElement|null=null,point={left:0,top:0,bottom:0,width:0},pending:AbortController|undefined,token=0;
 let query='',composing=false;
 const searchField=host.querySelector<HTMLElement>('.wb-context-search')!,searchInput=searchField.querySelector<HTMLInputElement>('input')!;
 const ancestors=host.querySelector<HTMLElement>('.wb-context-ancestors')!;
 const state=():ContextState=>({open:isOpen,path:trail.map(t=>t.id),checked:{...checked},busy,lastAction,error,...(options.searchable?{query}:{})});
 const current=()=>trail.at(-1)?.children??items;
 const trackSelection=getComputedStyle(root).getPropertyValue('--wb-track-selection').trim()==='1';
 const scene=createScene(root,menu,life,index=>{const b=menu.querySelectorAll<HTMLButtonElement>('button[role]')[index];if(b)focusControl(b);});
 const hoverFocus=getComputedStyle(root).getPropertyValue('--wb-hover-focus').trim()!=='0';
 const pointerLight=getComputedStyle(root).getPropertyValue('--wb-pointer-light').trim()==='1';
 const controls=()=>[...menu.querySelectorAll<HTMLButtonElement>('button[role]'),...ancestors.querySelectorAll<HTMLButtonElement>('button')];
 function focusControl(control:HTMLElement){
  control.focus({preventScroll:true});
  // Reveal only inside the menu: scrolling an ancestor can move its anchor and dismiss it.
  const viewport=panel.getBoundingClientRect(),bounds=control.getBoundingClientRect();
  const scale=panel.offsetHeight?viewport.height/panel.offsetHeight:0;if(!scale)return;
  const top=viewport.top+panel.clientTop*scale,bottom=top+panel.clientHeight*scale;
  const delta=bounds.top<top||bounds.height>bottom-top?bounds.top-top:Math.max(0,bounds.bottom-bottom);
  if(delta)panel.scrollTop+=delta/scale;if(trackSelection)selectionPlane(menu,control);scene.select(control);
  // Reveal keyboard-focused plates inside their own reel, without scrolling
  // an ancestor and moving the context anchor.
  if(menu.contains(control)&&menu.scrollWidth>menu.clientWidth+1){
   const visible=menu.getBoundingClientRect(),item=control.getBoundingClientRect(),ratio=menu.offsetWidth?visible.width/menu.offsetWidth:0;
   const dx=item.left<visible.left+8||item.right>visible.right-8?(item.left+item.right-visible.left-visible.right)/2:0;
   if(ratio&&dx)menu.scrollLeft+=dx/ratio;
  }
 }
 function position(){
  if(layout?.position(panel,target===defaultTarget?opener:target,current(),!!trail.length||!!options.searchable||!!error))return;
  positionPanel(panel,point,true);
 }
 const panelObserver=typeof ResizeObserver!=='undefined'&&getComputedStyle(root).getPropertyValue('--wb-scene').trim()==='1'?new ResizeObserver(()=>{if(isOpen&&!life.dead)position();}):undefined;
 panelObserver?.observe(panel);life.cleanup(()=>panelObserver?.disconnect());
 function render(focusID?:string){
  // Keep launcher indicators bound to root options even while a submenu is mounted.
  if(root.classList.contains('wb-switch-preview')){
   const toggles=items.filter(item=>item.kind==='checkbox');
   defaultTarget.querySelectorAll<HTMLElement>('.wb-context-object i').forEach((mark,index)=>{
    const item=toggles[index];
    mark.hidden=!item;
    mark.toggleAttribute('data-checked',!!item&&!!(options.checked??checked)[item.id]);
   });
  }
  const active=document.activeElement,ownedFocus=active instanceof HTMLElement&&menu.contains(active)?active.closest<HTMLButtonElement>('[data-menu-action]')?.dataset.menuAction:undefined;
  // Decorative layouts use actual action positions, excluding separators.
  if(!options.searchable)query='';
  const shown=query?matchItems(current().filter(item=>item.kind!=='separator'),query):current();
  searchField.hidden=!options.searchable;if(!composing&&searchInput.value!==query)searchInput.value=query;searchInput.readOnly=busy;searchInput.disabled=!!options.disabled;
  ancestors.hidden=!options.hierarchyPreview||!trail.length;root.dataset.wbHierarchyPreview=String(!!options.hierarchyPreview);
  ancestors.innerHTML=ancestors.hidden?'':`<button type="button" data-menu-level="-1">${h(options.targetLabel??'操作対象')}</button>`+trail.map((parent,i)=>i===trail.length-1?`<span aria-current="location">${h(parent.label)}</span>`:`<button type="button" data-menu-level="${i}">${h(parent.label)}</button>`).join('');
  const actions=shown.filter(item=>item.kind!=='separator');
  menu.style.setProperty('--wb-item-count',String(actions.length));
  menu.dataset.wbItemCount=String(actions.length);menu.dataset.wbCjk=String(actions.every(item=>/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(item.label)));
  menu.dataset.wbCompact=String(actions.length<=8&&(options.targetLabel?.length??0)<=16&&actions.every(item=>item.label.length<=9&&(item.description?.length??0)<=6&&(item.shortcut?.length??0)<=6&&!(item.description&&(item.shortcut||item.children?.length))));
  // Expressive small collections may let faces extend past a transparent shell.
  // Dense/long collections instead need one readable scrolling surface.
  const denseScene=getComputedStyle(root).getPropertyValue('--wb-scene').trim()==='1'&&menu.dataset.wbCompact==='false';
  panel.style.overflow=denseScene?'auto':'';
  panel.style.backgroundColor=denseScene?'var(--paper,var(--wb-bg))':'';
  for(const title of panel.querySelectorAll<HTMLElement>('.wb-context-subject,.wb-context-heading'))title.style.color=denseScene?'var(--ink,var(--wb-ink))':'';
  const beforeScene=scene.capture(trail.length);
  const restoreMotion=preserveItemMotion(menu);
  let group:string|undefined,opened=false,flatIndex=0,actionIndex=0,groupIndex=0;const menuHTML=shown.map(item=>{
   if(item.kind==='separator'){flatIndex++;const closing=opened?'</div>':'';opened=false;group=undefined;return closing+'<div class="wb-context-separator" role="separator"></div>';}
   const name=item.group??'',changed=!opened||name!==group;const head=changed?`${opened?'</div>':''}<div class="wb-context-batch" style="--wb-group-index:${groupIndex++}" ${name?`role="group" aria-label="${h(name)}"`:''}>${name?`<div class="wb-menu-group" role="presentation">${h(name)}</div>`:''}`:'';opened=true;group=name;if(changed&&name)flatIndex++;flatIndex++;
   const check=item.kind==='checkbox'||item.kind==='radio',role=check?`menuitem${item.kind}`:'menuitem';
   return `${head}<button type="button" role="${role}" data-menu-action="${h(item.id)}" data-wb-index="${actionIndex}"${scene.name(item.label,item.description)} data-menu-flat-index="${flatIndex}" style="--wb-item-index:${actionIndex++}" tabindex="-1" ${check?`aria-checked="${!!(options.checked??checked)[item.id]}"`:''} ${item.disabled?'aria-disabled="true"':''} ${item.children?.length?'aria-haspopup="menu" aria-expanded="false"':''} ${item.danger?'data-danger="true"':''}><span class="wb-menu-glyph">${check?((options.checked??checked)[item.id]?icon('check'):'<i></i>'):icon(item.icon)}</span><span class="wb-menu-copy"><strong>${scene.text(item.label)}</strong>${item.description?`<small>${h(item.description)}</small>`:''}</span>${item.children?.length?`<span class="wb-menu-chevron">${icon('chevron')}</span>`:item.shortcut?`<kbd>${h(item.shortcut)}</kbd>`:''}</button>`;
  }).join('')+(opened?'</div>':'');updateItemMarkup(menu,menuHTML);restoreMotion();
  if(preview)restorePreview();
  host.querySelector<HTMLElement>('.wb-context-subject')!.textContent=trail.at(-1)?.label??options.targetLabel??'選択したアイテム';
  root.dataset.wbContextDepth=String(trail.length);
  host.querySelector<HTMLElement>('[data-menu-back]')!.hidden=!trail.length;host.querySelector<HTMLElement>('.wb-context-heading > span')!.textContent=trail.at(-1)?.label??options.label??'操作';
  menu.setAttribute('aria-label',trail.at(-1)?.label??options.label??'操作');
  defaultTarget.setAttribute('aria-label',options.targetLabel??'操作対象。Shift F10でメニューを開く');
  defaultTarget.querySelector<HTMLElement>('.wb-context-target-copy strong')!.textContent=options.targetLabel??'選択したアイテム';
  defaultTarget.querySelector<HTMLElement>('.wb-context-target-copy small')!.textContent=options.targetDescription??'右クリック、Shift F10、または右のボタン';
  host.querySelector<HTMLElement>('.wb-context-status')!.textContent=busy?'処理中…':error||(!shown.length?(query?'一致する操作がありません。':'利用できる操作はありません。'):'');
  menu.setAttribute('aria-busy',String(busy));opener.disabled=!!options.disabled;
  if(isOpen){position();if(focusID!==undefined||ownedFocus!==undefined){const choices=controls();focusControl(choices.find(b=>b.dataset.menuAction===(focusID??ownedFocus))??choices[0]??menu);}}scene.arrange(beforeScene,trail.length);
 }
 function close(restore=true){
  if(!isOpen)return;
  scene.stop();isOpen=false;pending?.abort();token++;busy=false;
  if(layout?.dismiss&&!life.dead)layout.dismiss(panel,()=>hidePanel(panel));
  else hidePanel(panel);
  opener.setAttribute('aria-expanded','false');root.dataset.wbOpen='false';
  if(restore&&origin?.isConnected)origin.focus({preventScroll:true});
  options.onOpenChange?.(false);emit(root,state());
 }
 function openAt(x?:number,y?:number){if(options.disabled||life.dead)return;origin=document.activeElement instanceof HTMLElement?document.activeElement:target;const r=target.getBoundingClientRect();anchor={left:r.left,top:r.top};point={left:x??r.left+12,top:y??r.bottom+6,bottom:y??r.bottom+6,width:r.width};scene.beginEntry();trail=[];query='';error='';isOpen=true;render();showPanel(panel);position();focusControl(controls()[0]??menu);opener.setAttribute('aria-expanded','true');root.dataset.wbOpen='true';scene.readyEntry();options.onOpenChange?.(true);life.pulse('open');scene.enter({x:x??point.left,y:y??point.top});emit(root,state());}
 function back(){if(!trail.length||busy)return;const parent=trail.pop()!;query='';render(parent.id);life.pulse('back');}
 async function activate(id:string){const item=current().find(i=>i.id===id);if(!item||item.disabled||options.disabled||busy)return;
  if(item.children?.length){trail.push(item);query='';render();life.pulse('submenu');return;}
  if(item.kind==='checkbox'||item.kind==='radio'){
   const next=item.kind==='radio'?true:!(options.checked??checked)[id];if(options.checked===undefined){if(item.kind==='radio')current().filter(i=>i.kind==='radio'&&i.group===item.group).forEach(i=>checked[i.id]=false);checked[id]=next;}options.onCheckedChange?.(id,next);render(id);emit(root,{...state(),requested:{id,checked:next}});life.pulse('check');return;
  }
  busy=true;error='';const n=++token;pending=new AbortController();render(id);
  try{const outcome=await options.onAction?.(item,pending.signal);if(life.dead||n!==token)return;busy=false;lastAction=item.id;host.querySelector('output')!.textContent=`${item.label} を選択しました。`;emit(root,{...state(),action:item.id});if(outcome!==false)close();else render(id);}
  catch(e){if(life.dead||n!==token)return;busy=false;error=e instanceof Error?e.message:'操作に失敗しました。';render(id);}
 }
 let targetEvents=new AbortController();
 function bindTarget(){
  targetEvents.abort();targetEvents=new AbortController();target=options.targetElement??defaultTarget;defaultTarget.hidden=target!==defaultTarget;
  target.addEventListener('contextmenu',e=>{if(options.disabled||e.defaultPrevented)return;e.preventDefault();e.stopPropagation();target.focus({preventScroll:true});openAt(e.clientX,e.clientY);},{signal:targetEvents.signal});
  target.addEventListener('keydown',e=>{if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')){if(options.disabled||e.defaultPrevented)return;e.preventDefault();e.stopPropagation();openAt();}},{signal:targetEvents.signal});
 }
 bindTarget();life.cleanup(()=>targetEvents.abort());
 panel.addEventListener('pointerleave',()=>{if(pointerLight){root.style.setProperty('--wb-pointer-x','50%');root.style.setProperty('--wb-pointer-y','30%');}},{signal:life.signal});
 // Touch has an explicit visible button in the default surface. For an external target, callers can use API.open().
 opener.addEventListener('click',()=>{if(isOpen)close();else openAt();},{signal:life.signal});
 menu.addEventListener('click',e=>{const b=(e.target as Element).closest<HTMLElement>('[data-menu-action]');if(b)void activate(b.dataset.menuAction!);},{signal:life.signal});
 menu.addEventListener('pointermove',e=>{if(pointerLight&&!life.reduced&&root.dataset.wbPaused!=='true'){const r=panel.getBoundingClientRect();root.style.setProperty('--wb-pointer-x',`${Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100))}%`);root.style.setProperty('--wb-pointer-y',`${Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100))}%`);}const b=(e.target as Element).closest<HTMLElement>('[data-menu-action]');if(b&&hoverFocus&&!busy&&b!==document.activeElement){b.focus({preventScroll:true});if(trackSelection)selectionPlane(menu,b);scene.select(b);}},{signal:life.signal,passive:true});
 host.querySelector('[data-menu-back]')!.addEventListener('click',back,{signal:life.signal});
 ancestors.addEventListener('click',e=>{const b=(e.target as Element).closest<HTMLElement>('[data-menu-level]');if(!b||busy)return;const level=Number(b.dataset.menuLevel),child=trail[level+1];trail=trail.slice(0,level+1);query='';render(child?.id);},{signal:life.signal});
 searchInput.addEventListener('compositionstart',()=>{composing=true;},{signal:life.signal});
 searchInput.addEventListener('compositionend',()=>{composing=false;query=searchInput.value;options.onQueryChange?.(query);render();},{signal:life.signal});
 searchInput.addEventListener('input',()=>{if(composing||busy)return;query=searchInput.value;options.onQueryChange?.(query);render();},{signal:life.signal});
 searchInput.addEventListener('keydown',e=>{if(composing||e.isComposing)return;if(e.key==='ArrowDown'){e.preventDefault();focusControl(controls()[0]??menu);}else if(e.key==='Enter'){e.preventDefault();const id=controls()[0]?.dataset.menuAction;if(id)void activate(id);}else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(query){query='';options.onQueryChange?.(query);render();}else if(trail.length)back();else close();}else if(e.key==='Tab')close();},{signal:life.signal});
 panel.addEventListener('keydown',e=>{if(e.target===searchInput)return;if(options.searchable&&e.key==='/'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();searchInput.focus();return;}const list=controls(),index=list.indexOf(document.activeElement as HTMLButtonElement);
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();if(trail.length)back();else close();}
  else if(e.key==='Tab'){close();}
  else if(e.key===(getComputedStyle(root).direction==='rtl'?'ArrowRight':'ArrowLeft')){e.preventDefault();back();}
  else if(e.key===(getComputedStyle(root).direction==='rtl'?'ArrowLeft':'ArrowRight')){const item=current().find(a=>a.id===list[index]?.dataset.menuAction);if(item?.children?.length){e.preventDefault();void activate(item.id);}}
  else if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?list.length-1:(index+(e.key==='ArrowDown'?1:-1)+list.length)%Math.max(1,list.length);if(list[next])focusControl(list[next]);}
  else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key!==' '){const ordered=[...list.slice(index+1),...list.slice(0,index+1)],match=ordered.find(b=>b.querySelector('strong')?.textContent?.toLowerCase().startsWith(e.key.toLowerCase()));if(match)focusControl(match);}
 },{signal:life.signal});
 document.addEventListener('pointerdown',e=>{if(isOpen&&!panel.contains(e.target as Node)&&!opener.contains(e.target as Node))close(false);},{signal:life.signal});
 window.addEventListener('resize',()=>{if(isOpen){position();if(trackSelection)selectionPlane(menu,menu.contains(document.activeElement)?document.activeElement as HTMLElement:undefined);}},{signal:life.signal});
 // A queued scroll from revealing the opener can arrive after openAt. Only dismiss if its anchor actually moved.
 document.addEventListener('scroll',e=>{if(!isOpen||!anchor||panel.contains(e.target as Node))return;const r=target.getBoundingClientRect();if(Math.abs(r.left-anchor.left)>.5||Math.abs(r.top-anchor.top)>.5)close(false);},{signal:life.signal,capture:true});
 life.cleanup(()=>close(false));render();
 return {getState:state,open:()=>openAt(),close:()=>{if(!life.dead)close();},reset(){if(life.dead)return;close();query='';checked={};seedChecked(items);lastAction=null;error='';render();},setPaused:life.setPaused,destroy:life.destroy,
 update(next){if(life.dead)return;const rebuild=next.items!==undefined&&next.items!==options.items;const targetChanged='targetElement' in next&&next.targetElement!==options.targetElement;options={...options,...next};if(targetChanged){close(false);bindTarget();}if(rebuild){const oldPath=trail.map(item=>item.id);items=unique(next.items!);trail=[];let entries=items;for(const id of oldPath){const parent=entries.find(item=>item.id===id);if(!parent?.children?.length||parent.disabled)break;trail.push(parent);entries=unique(parent.children);}seedChecked(items);}if(next.checked)checked={...next.checked};if(options.disabled)close();render();
  // Updating the target label can reflow the page and clamp its scroll offset.
  if(isOpen&&anchor){
   const r=target.getBoundingClientRect(),dy=r.top-anchor.top;
   point={left:point.left+r.left-anchor.left,top:point.top+dy,bottom:point.bottom+dy,width:r.width};
   anchor={left:r.left,top:r.top};
   position();
  }
 }};
}
