import {createScene} from './scene.ts';
import {escape as h,selectionPlane,preserveItemMotion,updateItemMarkup,icon,art,unique,identity,seed,owned,lifecycle,emit,trapModal,lockScroll,type WorkbenchAPI} from './core.ts';
import {matchItems,type Searchable} from './model.ts';
export interface CommandItem extends Searchable {icon?:string;shortcut?:string;children?:CommandItem[];}
export interface CommandOptions {
 label?:string;triggerLabel?:string;placeholder?:string;items?:CommandItem[];
 hierarchyPreview?:boolean;groupNavigation?:'tabs'|'rail';group?:string|null;onGroupChange?:(group:string|null)=>void;
 open?:boolean;defaultOpen?:boolean;disabled?:boolean;hotkey?:boolean;
 onOpenChange?:(open:boolean)=>void;
 onExecute?:(item:CommandItem,signal:AbortSignal)=>void|boolean|Promise<void|boolean>;
}
export interface CommandState {open:boolean;query:string;path:string[];busy:boolean;error:string;lastCommand:string|null;group?:string|null;}
const shortcuts=new Set<{root:HTMLElement;enabled:()=>boolean;open:()=>void}>();
let listening=false;
function globalKey(event:KeyboardEvent){if(event.defaultPrevented||event.isComposing||event.repeat||!(event.ctrlKey||event.metaKey)||event.altKey||event.key.toLowerCase()!=='k')return;
 const candidates=[...shortcuts].filter(s=>s.enabled()&&s.root.isConnected&&s.root.getClientRects().length>0);
 const top=document.querySelector('dialog[open]');
 const candidate=candidates.find(s=>s.root.contains(document.activeElement))??candidates.find(s=>!top||top.contains(s.root));
 if(candidate){event.preventDefault();candidate.open();}
}
function launcherPreview(items:CommandItem[]){
 return items.filter(item=>!item.disabled).slice(0,2).map(item=>item.label).join('　·　');
}
export function commandMarkup(options:CommandOptions={},prefix='wb-command'){
 return `<div class="wb-command-launcher">${art('launcher')}<div class="wb-command-symbol" aria-hidden="true">${icon('command')}<i></i><i></i><i></i></div><div class="wb-launch-copy"><span class="wb-eyebrow">COMMAND CENTER</span><strong>${h(options.label??'コマンドパレット')}</strong><p>${h(launcherPreview(options.items??[]))}</p></div><button type="button" class="wb-command-launch" ${options.disabled?'disabled':''}>${icon('search')}<span>${h(options.triggerLabel??'コマンドを探す')}</span><kbd>${options.hotkey?'Ctrl K':'↵'}</kbd></button></div><dialog class="wb-command-dialog" aria-labelledby="${prefix}-title" data-demo-root><div class="wb-command-frame">${art('command')}<header class="wb-command-top"><span class="wb-eyebrow" id="${prefix}-title">${h(options.label??'コマンドパレット')}</span><button type="button" class="wb-command-close wb-icon-button" aria-label="閉じる">${icon('close')}</button></header><div class="wb-command-path" hidden></div><div class="wb-command-entry">${icon('search')}<input type="search" class="wb-command-input" role="combobox" aria-label="コマンドを検索" aria-autocomplete="list" aria-expanded="true" aria-controls="${prefix}-list" placeholder="${h(options.placeholder??'何をしますか？')}" autocomplete="off"><kbd>ESC</kbd></div><nav class="wb-command-ancestors" aria-label="コマンドの階層" hidden></nav><nav class="wb-command-groups" aria-label="分類で絞り込む" hidden></nav><div id="${prefix}-list" class="wb-command-list" role="listbox" aria-label="コマンド一覧"></div><p class="wb-command-status" role="status"></p><footer class="wb-command-foot"><span><kbd>↑</kbd><kbd>↓</kbd> 選択</span><span><kbd>↵</kbd> 実行</span><output>0 COMMANDS</output></footer></div></dialog><span class="wb-sr wb-command-announcement" role="status"></span>`;
}
export function createCommand(root:HTMLElement,provided:CommandOptions={}):WorkbenchAPI<CommandOptions,CommandState>{
 let options=seed(root,provided),items=unique(options.items??[]),isOpen=false,query='',active=0,busy=false,error='',lastCommand:string|null=null;
 let selectedGroup:string|null=null;
 let trail:CommandItem[]=[],visible:CommandItem[]=[],returnTo:HTMLElement|null=null,release: (()=>void)|undefined,execution:AbortController|undefined,token=0;
 const life=lifecycle(root),host=owned(root),uid=identity('wb-command');host.innerHTML=commandMarkup(options,uid);
 const dialog=host.querySelector<HTMLDialogElement>('dialog')!,input=host.querySelector<HTMLInputElement>('.wb-command-input')!,list=host.querySelector<HTMLElement>('.wb-command-list')!,trigger=host.querySelector<HTMLButtonElement>('.wb-command-launch')!;
 const preview=host.querySelector<HTMLElement>('.wb-launch-copy p')!;
 const keycap=trigger.querySelector('kbd')!;
 function syncLauncher(){
  preview.textContent=launcherPreview(items);
  keycap.textContent=options.hotkey?(/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K'):'↵';
  keycap.setAttribute('aria-hidden','true');
  trigger.setAttribute('aria-keyshortcuts',options.hotkey?'Control+k Meta+k':'Enter');
 }
 syncLauncher();
 const trackSelection=getComputedStyle(root).getPropertyValue('--wb-track-selection').trim()==='1';
 const hoverFocus=getComputedStyle(root).getPropertyValue('--wb-hover-focus').trim()!=='0';
 const scene=createScene(root,list,life,index=>move(index));
 let composing=false;trapModal(dialog,life.signal);
 const state=():CommandState=>({open:isOpen,query,path:trail.map(x=>x.id),busy,error,lastCommand,...(options.groupNavigation?{group:selectedGroup}:{})});
 function move(index:number,direction=1,reveal=true){
  active=-1;
  for(let offset=0;offset<visible.length;offset++){const candidate=((index+direction*offset)%visible.length+visible.length)%visible.length;if(!visible[candidate].disabled){active=candidate;break;}}
  const children=[...list.querySelectorAll<HTMLElement>('[role=option]')];children.forEach((el,i)=>el.setAttribute('aria-selected',String(i===active)));const current=children[active];if(current){input.setAttribute('aria-activedescendant',current.id);if(reveal)current.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});}else input.removeAttribute('aria-activedescendant');if(trackSelection)selectionPlane(list,current);scene.select(current);
 }
 function paint(resetSelection=false){
  const previousId=resetSelection?undefined:visible[active]?.id;
  const levelItems=trail.at(-1)?.children??items,groups=[...new Set(levelItems.map(item=>item.group).filter((name):name is string=>!!name))];
  const requested=options.group===undefined?selectedGroup:options.group;
  selectedGroup=options.groupNavigation&&requested&&groups.includes(requested)?requested:null;
  visible=matchItems(selectedGroup?levelItems.filter(item=>item.group===selectedGroup):levelItems,query);
  const groupNav=host.querySelector<HTMLElement>('.wb-command-groups')!;
  groupNav.hidden=!options.groupNavigation||groups.length<2;root.dataset.wbGroupNavigation=options.groupNavigation??'none';
  groupNav.innerHTML=groupNav.hidden?'':`<button type="button" data-command-group="" aria-pressed="${selectedGroup===null}">すべて</button>`+groups.map(name=>`<button type="button" data-command-group="${h(name)}" aria-pressed="${selectedGroup===name}">${h(name)}</button>`).join('');
  // Presentation geometry follows the current filtered data; it never invents entries.
  list.style.setProperty('--wb-item-count',String(visible.length));
  list.style.setProperty('--wb-group-count',String(visible.reduce((count,item,i)=>count+(i===0||visible[i-1].group!==item.group?1:0),0)));
  list.dataset.wbItemCount=String(visible.length);
  list.dataset.wbCompact=String(visible.length<=8&&visible.every(item=>item.label.length<=10&&(item.description?.length??0)<=14&&(item.shortcut?.length??0)<=5&&(item.group?.length??0)<=16));
  const beforeScene=scene.capture(trail.length);
  const restoreMotion=preserveItemMotion(list);
  let html='',group:string|undefined,groupIndex=0;
  visible.forEach((item,i)=>{
   if(i===0||item.group!==group){if(i>0)html+='</div>';group=item.group;let end=i+1;while(end<visible.length&&visible[end].group===item.group)end++;const heading=`${uid}-group-${groupIndex++}`;html+=`<div class="wb-command-batch" style="--wb-group-index:${groupIndex-1};--wb-group-size:${end-i}" ${group?`role="group" aria-labelledby="${heading}"`:''}>${group?`<div class="wb-command-group" id="${heading}" role="presentation">${h(group)}</div>`:''}`;}
   html+=`<div class="wb-command-option" role="option" id="${uid}-option-${i}" data-command="${h(item.id)}" data-wb-index="${i}"${scene.name(item.label,item.description)} style="--wb-item-index:${i}" aria-selected="false" ${item.disabled?'aria-disabled="true"':''}><span class="wb-command-icon">${icon(item.icon??'file')}</span><span class="wb-command-copy"><strong>${scene.text(item.label)}</strong>${item.description?`<small>${h(item.description)}</small>`:''}${options.hierarchyPreview&&item.children?.length?`<span class="wb-command-child-preview">${item.children.slice(0,3).map(child=>`<span>${h(child.label)}</span>`).join('')}</span>`:''}</span>${item.children?.length?`<span class="wb-command-next">${icon('chevron')}</span>`:item.shortcut?`<kbd>${h(item.shortcut)}</kbd>`:''}</div>`;
  });updateItemMarkup(list,html+(visible.length?'</div>':''));restoreMotion();
  active=previousId===undefined?0:visible.findIndex(item=>item.id===previousId);if(active<0)active=0;
  host.querySelector<HTMLElement>('.wb-launch-copy strong')!.textContent=options.label??'コマンドパレット';dialog.querySelector<HTMLElement>('.wb-command-top .wb-eyebrow')!.textContent=options.label??'コマンドパレット';trigger.querySelector('span')!.textContent=options.triggerLabel??'コマンドを探す';
  const ancestors=host.querySelector<HTMLElement>('.wb-command-ancestors')!;ancestors.hidden=!options.hierarchyPreview||!trail.length;root.dataset.wbHierarchyPreview=String(!!options.hierarchyPreview);
  ancestors.innerHTML=ancestors.hidden?'':`<button type="button" data-command-root>${h(options.label??'コマンド')}</button>`+trail.map((parent,i)=>i===trail.length-1?`<span aria-current="location">${h(parent.label)}</span>`:`<button type="button" data-command-level="${i}">${h(parent.label)}</button>`).join('');
  const path=host.querySelector<HTMLElement>('.wb-command-path')!;path.hidden=!trail.length;path.innerHTML=trail.length?`<button type="button" data-command-back>${icon('chevron')}戻る</button>${trail.map((parent,i)=>`<button type="button" data-command-level="${i}" ${i===trail.length-1?'aria-current="location"':''}>${h(parent.label)}</button>`).join('')}`:'';
  dialog.querySelector<HTMLElement>('.wb-command-status')!.textContent=busy?'処理中…':error||(!visible.length?'一致するコマンドがありません。':'');
  dialog.querySelector('output')!.textContent=`${visible.length} COMMANDS`;
  dialog.setAttribute('aria-busy',String(busy));root.dataset.wbBusy=String(busy);trigger.disabled=!!options.disabled;
  if(input.value!==query&&!composing)input.value=query;
  input.readOnly=busy;input.placeholder=options.placeholder??'何をしますか？';move(active);scene.arrange(beforeScene,trail.length);
 }
 function applyOpen(next:boolean){
  if(next===isOpen)return;
  if(next){if(options.disabled||life.dead)return;returnTo=document.activeElement instanceof HTMLElement?document.activeElement:trigger;scene.beginEntry();isOpen=true;query='';active=0;trail=[];selectedGroup=null;error='';paint(true);dialog.showModal();if(trackSelection)selectionPlane(list,list.querySelector<HTMLElement>('[aria-selected=true]')??undefined);release=lockScroll(document);input.focus();root.dataset.wbOpen='true';scene.readyEntry();life.pulse('open');scene.enter();}
  else{scene.stop();isOpen=false;token++;execution?.abort();busy=false;if(dialog.open)dialog.close();release?.();release=undefined;root.dataset.wbOpen='false';if(returnTo?.isConnected)returnTo.focus({preventScroll:true});}
  emit(root,state());
 }
 function requestOpen(next:boolean){if(life.dead)return;options.onOpenChange?.(next);if(options.open===undefined)applyOpen(next);}
 function navigateLevel(index:number){if(busy||index<0||index>=trail.length-1)return;trail=trail.slice(0,index+1);query='';selectedGroup=null;active=0;paint(true);input.focus();life.pulse('back');}
 function back(){if(busy||!trail.length)return;trail.pop();query='';selectedGroup=null;active=0;paint(true);input.focus();life.pulse('back');}
 async function execute(index:number){const item=visible[index];if(!item||item.disabled||busy||options.disabled)return;
  if(item.children?.length){unique(item.children);trail.push(item);query='';selectedGroup=null;active=0;paint(true);life.pulse('drill');return;}
  error='';busy=true;const n=++token;execution=new AbortController();paint();
  try{const result=await options.onExecute?.(item,execution.signal);if(life.dead||n!==token)return;busy=false;lastCommand=item.id;preview.textContent=`✓　${item.label}`;host.querySelector<HTMLElement>('.wb-command-announcement')!.textContent=`${item.label} を選択しました。`;emit(root,{...state(),executed:item.id});if(result!==false)requestOpen(false);paint();}
  catch(e){if(life.dead||n!==token)return;busy=false;if((e as Error).name!=='AbortError')error=e instanceof Error?e.message:'コマンドの実行に失敗しました。';paint();}
 }
 trigger.addEventListener('click',()=>requestOpen(true),{signal:life.signal});
 host.querySelector('.wb-command-close')!.addEventListener('click',()=>requestOpen(false),{signal:life.signal});
 dialog.addEventListener('cancel',e=>{e.preventDefault();e.stopPropagation();requestOpen(false);},{signal:life.signal});
 dialog.addEventListener('click',e=>{if((e.target as Element).closest('[data-command-root]')&&!busy){trail=[];query='';selectedGroup=null;paint(true);input.focus();return;}const category=(e.target as Element).closest<HTMLElement>('[data-command-group]');if(category&&!busy){const next=category.dataset.commandGroup||null;options.onGroupChange?.(next);if(options.group===undefined)selectedGroup=next;paint(true);input.focus();emit(root,state());return;}if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)requestOpen(false);}if((e.target as Element).closest('[data-command-back]'))back();const level=(e.target as Element).closest<HTMLElement>('[data-command-level]');if(level)navigateLevel(Number(level.dataset.commandLevel));const item=(e.target as Element).closest<HTMLElement>('[data-command]');if(item)void execute(visible.findIndex(x=>x.id===item.dataset.command));},{signal:life.signal});
 list.addEventListener('pointermove',e=>{const item=(e.target as Element).closest<HTMLElement>('[data-command]');if(item&&hoverFocus&&!busy&&item.getAttribute('aria-disabled')!=='true'&&item.dataset.command!==visible[active]?.id)move(visible.findIndex(x=>x.id===item.dataset.command),1,false);},{signal:life.signal,passive:true});
 window.addEventListener('resize',()=>{if(isOpen&&trackSelection)selectionPlane(list,list.querySelector<HTMLElement>('[aria-selected=true]')??undefined);},{signal:life.signal});
 input.addEventListener('compositionstart',()=>{composing=true;},{signal:life.signal});
 input.addEventListener('compositionend',()=>{composing=false;query=input.value;active=0;paint(true);},{signal:life.signal});
 input.addEventListener('input',()=>{if(!composing&&!busy){query=input.value;active=0;paint(true);}},{signal:life.signal});
 input.addEventListener('keydown',e=>{if(composing||e.isComposing)return;if(e.key==='Enter'){e.preventDefault();void execute(active);}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const direction=e.key==='ArrowDown'?1:-1;move(active+direction,direction);}if(e.key==='Home'&&e.ctrlKey){e.preventDefault();move(0);}if(e.key==='End'&&e.ctrlKey){e.preventDefault();move(visible.length-1,-1);}if(e.key==='Backspace'&&!input.value)back();},{signal:life.signal});
 root.addEventListener('keydown',e=>{if(!e.defaultPrevented&&!e.isComposing&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();requestOpen(!isOpen);}},{signal:life.signal});
 const shortcut={root,enabled:()=>!!options.hotkey&&!options.disabled,open:()=>requestOpen(!isOpen)};shortcuts.add(shortcut);if(!listening){document.addEventListener('keydown',globalKey);listening=true;}
 life.cleanup(()=>{applyOpen(false);execution?.abort();shortcuts.delete(shortcut);if(!shortcuts.size&&listening){document.removeEventListener('keydown',globalKey);listening=false;}});
 paint();if(options.open??options.defaultOpen)applyOpen(true);
 return {getState:state,open:()=>requestOpen(true),close:()=>requestOpen(false),reset(){if(life.dead)return;query='';trail=[];selectedGroup=null;active=0;error='';paint(true);},setPaused:life.setPaused,destroy:life.destroy,
  update(next){if(life.dead)return;const changed=next.items!==undefined&&next.items!==options.items;options={...options,...next};if(changed){items=unique(next.items!);let level=items;const retained:CommandItem[]=[];for(const previous of trail){const replacement=level.find(item=>item.id===previous.id&&!item.disabled&&item.children?.length);if(!replacement)break;retained.push(replacement);level=unique(replacement.children!);}trail=retained;}if(changed||'hotkey' in next)syncLauncher();if(next.open!==undefined)applyOpen(next.open);if(options.disabled)applyOpen(false);paint();}
 };
}
