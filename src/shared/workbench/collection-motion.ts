type Life={signal:AbortSignal;readonly dead:boolean;readonly reduced:boolean;cleanup(fn:()=>void):void};
type Box={x:number;y:number;width:number;height:number};
type Frame=Map<string,Box>;
/** Optional expression of actual destinations and records. No synthetic items or delayed state. */
function motionOwner(root:HTMLElement,life:Life,property:string){
 const enabled=getComputedStyle(root).getPropertyValue(property).trim()==='1',running=new Set<Animation>();
 // Lifecycle flags avoid one computed-style flush per card on bulk pause.
 const moving=()=>enabled&&!life.dead&&!life.reduced&&!document.hidden&&root.dataset.wbPaused!=='true'&&root.dataset.wbVisible!=='false';
 const stop=()=>{running.forEach(a=>a.cancel());running.clear();};
 const animate=(node:HTMLElement,frames:Keyframe[],duration=460,delay=0)=>{if(!moving())return;const a=node.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.8,.2,1)'});running.add(a);a.finished.catch(()=>{}).finally(()=>running.delete(a));};
 const syncMotion=()=>{const active=moving(),value=active?'on':'off';if(root.dataset.ntMotion!==value)root.dataset.ntMotion=value;if(!active)stop();};
 if(enabled)syncMotion();
 const observer=enabled?new MutationObserver(syncMotion):undefined;
 observer?.observe(root,{attributes:true,attributeFilter:['data-wb-visible','data-wb-paused','data-wb-reduced']});
 if(enabled)document.addEventListener('visibilitychange',syncMotion,{signal:life.signal});
 life.cleanup(()=>{stop();observer?.disconnect();});
 return{enabled,moving,stop,animate};
}
export function createNavigationMotion(root:HTMLElement,life:Life){
 const orbitPhases=new Map<string,{count:number;index:number;angle:number}>();
 const owner=motionOwner(root,life,'--nt-navigation'),reflow=getComputedStyle(root).getPropertyValue('--nt-navigation-reflow').trim()==='1';
 const items=()=>[...root.querySelectorAll<HTMLElement>('.wb-nav-desktop>.wb-nav-list>li,.wb-nav-dialog>nav>.wb-nav-list>li')].filter(e=>e.getClientRects().length&&e.querySelector(':scope>a[data-nav],:scope>button[data-nav-group],:scope>details[data-nav-mobile-group]'));
 const key=(e:HTMLElement)=>{const item=e.querySelector<HTMLElement>(':scope>a[data-nav],:scope>button[data-nav-group],:scope>details[data-nav-mobile-group]')!;return(e.closest('dialog')?'mobile:':'desktop:')+(item.dataset.nav??item.dataset.navGroup??item.dataset.navMobileGroup);};
 function capture():Frame{const f:Frame=new Map();if(!owner.enabled)return f;for(const e of items())f.set(key(e),e.getBoundingClientRect());owner.stop();return f;}
 function paint(before:Frame){
  if(!owner.enabled)return;
  const rows=items();for(const region of ['desktop','mobile']){const group=rows.filter(e=>!!e.closest('dialog')===(region==='mobile')),index=group.findIndex(e=>e.querySelector('[aria-current=page],[data-current]'));
   const active=Math.max(0,index),previous=orbitPhases.get(region);let phase=-active*360/Math.max(1,group.length);if(previous&&group.length>0&&previous.count===group.length){let step=(active-previous.index+group.length)%group.length;if(step>group.length/2)step-=group.length;phase=previous.angle-step*360/Math.max(1,group.length);}orbitPhases.set(region,{count:group.length,index:active,angle:phase});
   if(group[0]?.parentElement)(group[0].parentElement as HTMLElement).style.setProperty('--route-count',String(group.length));
   group.forEach((e,i)=>{if(!e.hasAttribute('data-route-index'))e.setAttribute('data-nt-initial','');e.dataset.routeIndex=String(i);e.style.setProperty('--route-index',String(i));e.style.setProperty('--route-orbit-angle',String(i*360/Math.max(1,group.length)+90+phase)+'deg');e.style.setProperty('--route-distance',String(i-Math.max(0,index)));e.style.setProperty('--route-distance-abs',String(Math.abs(i-Math.max(0,index))));});
  }
  const initial=rows.filter(item=>item.hasAttribute('data-nt-initial'));
  // Flush initial geometry once, then enable transitions together. Reading each
  // item after removing the previous attribute forced a full layout per route.
  if(initial.length){root.getBoundingClientRect();for(const item of initial)item.removeAttribute('data-nt-initial');}
  const activeName=root.querySelector('.wb-nav-location')?.textContent??'';
  for(const button of root.querySelectorAll<HTMLElement>('[data-nav-group]')){if(button.hasAttribute('data-current'))button.dataset.currentChild=activeName;else delete button.dataset.currentChild;}
  for(const group of root.querySelectorAll<HTMLElement>('.wb-nav-mobile-group')){const summary=group.querySelector<HTMLElement>('summary')!;const child=group.querySelector('[aria-current=page] strong')?.textContent;if(child)summary.dataset.currentChild=child;else delete summary.dataset.currentChild;}
  const desktop=rows.filter(e=>!e.closest('dialog')),mobile=rows.filter(e=>e.closest('dialog'));
  root.dataset.routeDense=String(activeName.length>(mobile.length?10:16)||Math.max(desktop.length,mobile.length)>6||rows.some(e=>{const c=e.querySelector(':scope>a[data-nav],:scope>button[data-nav-group],:scope>details[data-nav-mobile-group]')!;const label=c.matches('details')?c.querySelector('summary')?.textContent:c.matches('button')?c.querySelector('span')?.textContent:c.querySelector('strong')?.textContent;return(label??'').length>(e.closest('dialog')?10:16);}));
  if(reflow){const box=root.getBoundingClientRect(),rx=root.offsetWidth?box.width/root.offsetWidth:1,ry=root.offsetHeight?box.height/root.offsetHeight:1;
   for(const e of rows){const prior=before.get(key(e)),now=e.getBoundingClientRect();if(!prior||!prior.width||!now.width)continue;const dx=(prior.x-now.x)/(rx||1),dy=(prior.y-now.y)/(ry||1),right=Math.max(0,e.offsetWidth-prior.width/(rx||1)),bottom=Math.max(0,e.offsetHeight-prior.height/(ry||1));if(Math.abs(dx)+Math.abs(dy)+right+bottom<1)continue;
    owner.animate(e,[{translate:`${dx}px ${dy}px`,clipPath:`inset(0 ${right}px ${bottom}px 0)`},{translate:'0px 0px',clipPath:'inset(0)'}]);
   }
  }
 }
 return{enabled:owner.enabled,capture,paint};
}
export function createTableMotion(root:HTMLElement,table:HTMLTableElement,life:Life){
 const owner=motionOwner(root,life,'--nt-table'),style=getComputedStyle(root),flow=style.getPropertyValue('--nt-reflow').trim()==='1',relay=style.getPropertyValue('--nt-column-transfer').trim()==='1',measure=owner.enabled&&style.getPropertyValue('--nt-measure').trim()==='1',columns=owner.enabled&&style.getPropertyValue('--nt-column-focus').trim()==='1';
 const rows=()=>[...table.querySelectorAll<HTMLTableRowElement>('tbody [data-row]')];let column:string|undefined,row:string|undefined,lastPage:number|undefined;
 const shelf=style.getPropertyValue('--nt-selection-shelf').trim()==='1',flap=style.getPropertyValue('--nt-sort-flap').trim()==='1',elastic=style.getPropertyValue('--nt-elastic').trim()==='1';let previousSort='',baselines=new Map<string,number>();
 const values=style.getPropertyValue('--nt-value-field').trim()==='1',pageTurn=style.getPropertyValue('--nt-page-turn').trim()==='1',cellFocus=style.getPropertyValue('--nt-cell-focus').trim()==='1';
 const reading=style.getPropertyValue('--wb-reading').trim();
 let previousSelection=new Set<string>();
 function capture(){
  const frame:Frame=new Map(),columns:Frame=new Map();
  if(owner.enabled){
   if(flow&&owner.moving())for(const e of rows())frame.set(e.dataset.row!,e.getBoundingClientRect());
   if(relay&&owner.moving())for(const head of table.querySelectorAll<HTMLElement>('thead [data-column]'))columns.set(head.dataset.column!,head.getBoundingClientRect());
   owner.stop();
  }
  return{rows:frame,columns};
 }
 function paint(snapshot:{rows:Frame;columns:Frame},data:{rows:Record<string,unknown>[];columns:{id:string;label?:string;kind?:string;format?:unknown;width?:number}[];page:number;selected:string[];disabled:boolean}){
  const before=snapshot.rows;baselines=new Map(data.columns.map(c=>[c.id,c.width??(c.kind==='number'?110:160)]));
  if(!owner.enabled)return;const current=rows();root.style.setProperty('--nt-position-digits',String(Math.max(1,...[...table.querySelectorAll('.wb-row-position')].map(e=>(e.textContent??'').length))));const prior=[...before.keys()].join('|'),next=current.map(e=>e.dataset.row).join('|');
  const picked=new Set(data.selected);
  const turning=lastPage!==undefined&&lastPage!==data.page;
  const scale=before.size?table.getBoundingClientRect().height/table.offsetHeight||1:1;
  current.forEach((e,i)=>{
   const id=e.dataset.row!;
   e.dataset.recordPosition=String(i);
   if(lastPage!==undefined&&previousSelection.has(id)!==picked.has(id)){
    const check=e.querySelector<HTMLElement>('[data-row-check]');
    if(check)owner.animate(check,[{opacity:.55},{opacity:1}],220);
    const label=e.querySelector<HTMLElement>('.wb-cell-text');
    if(label&&['spine','margin','drawer','shelf','ticket'].includes(reading)){
     owner.animate(label,[{translate:picked.has(id)?'-4px 0':'4px 0'},{translate:'0 0'}],300);
    }
   }
   if(!flow||!before.size||turning||prior===next)return;
   const old=before.get(id),now=e.getBoundingClientRect();
   if(old&&Math.abs(old.y-now.y)>1)owner.animate(e,[{translate:`0px ${(old.y-now.y)/scale}px`},{translate:'0px 0px'}],380);
   else if(!old)owner.animate(e,[{opacity:.35},{opacity:1}],260);
  });
  previousSelection=picked;
  if(values)for(const c of data.columns.filter(c=>c.kind==='number'&&!c.format)){
   const finite=data.rows.map(r=>Number(r[c.id])).filter(Number.isFinite),max=Math.max(1,...finite.map(Math.abs));
   for(const tr of current){const value=Number(data.rows.find(r=>String(r.id)===tr.dataset.row)?.[c.id]);for(const td of tr.querySelectorAll<HTMLElement>('[data-column]'))if(td.dataset.column===c.id&&Number.isFinite(value)){td.dataset.numeric='true';td.style.setProperty('--nt-value-ratio',Math.min(100,Math.abs(value)/max*100)+'%');}}
  }
  if(pageTurn&&turning){
   // Keep scroll bounds and action targets fixed during a page change.
   const direction=(data.page>lastPage! ? 1:-1)*(getComputedStyle(table).direction==='rtl'?-1:1);
   for(const [i,tr] of current.slice(0,12).entries()){
    const label=tr.querySelector<HTMLElement>('.wb-cell-text');
    if(label)owner.animate(label,[{translate:reading==='receipt'?'0 5px':`${direction*8}px 0`,opacity:.3},{translate:'0 0',opacity:1}],280,i*16);
   }
  }
  lastPage=data.page;
  const sortHead=table.querySelector<HTMLElement>('thead [aria-sort]'),sortKey=(sortHead?.dataset.column??'')+':'+(sortHead?.getAttribute('aria-sort')??'');
  if(previousSort&&sortKey!==previousSort&&owner.moving()&&!relay){
   const field=sortHead?.dataset.column;
   current.slice(0,12).forEach((tr,i)=>{
    const target=field?[...tr.cells].find(c=>c.dataset.column===field):tr.querySelector('[data-first-column]');
    const value=target?.firstElementChild;
    if(!(value instanceof HTMLElement))return;
    const start=flap?{transform:'perspective(300px) rotateX(-35deg)',opacity:.5}:{opacity:.45};
    owner.animate(value,[start,{transform:'none',opacity:1}],flap?340:240,i*14);
   });
  }
  previousSort=sortKey;
  if(shelf){const parent=root.querySelector<HTMLElement>('.wb-data-frame')!;let list=parent.querySelector<HTMLElement>('.nt-selection-records');if(!list){list=document.createElement('div');list.className='nt-selection-records';parent.querySelector('.wb-data-footer')!.before(list);}list.hidden=root.dataset.wbHasSelection==='false';const sorted=table.querySelector<HTMLElement>('thead [aria-sort]')?.dataset.column,field=data.columns.find(c=>c.id===sorted)??data.columns.find(c=>c.kind==='number');const fragment=document.createDocumentFragment();for(const id of data.selected){const record=data.rows.find(r=>String(r.id)===id);if(!record)continue;const name=String(record[data.columns[0]?.id]??id),button=document.createElement('button');button.type='button';button.disabled=data.disabled;button.dataset.tableDeselect=id;button.dataset.focusKey='deselect-'+id;button.setAttribute('aria-label',name+'の選択を解除');const label=document.createElement('strong');label.textContent=name;button.append(label);if(field){const value=document.createElement('small');value.textContent=(field.label??field.id)+' / '+String(record[field.id]??'—');button.append(value);}fragment.append(button);}list.replaceChildren(fragment);}
  if(relay&&snapshot.columns.size){const box=root.getBoundingClientRect(),scale=root.offsetWidth?box.width/root.offsetWidth:1;
   for(const head of table.querySelectorAll<HTMLElement>('thead [data-column]')){const old=snapshot.columns.get(head.dataset.column!);if(!old)continue;const dx=(old.x-head.getBoundingClientRect().x)/(scale||1);if(Math.abs(dx)<1)continue;
    for(const cell of table.querySelectorAll<HTMLElement>('[data-column]'))if(cell.dataset.column===head.dataset.column)owner.animate(cell,[{translate:`${dx}px 0px`},{translate:'0px 0px'}],560);
   }
  }
  for(const input of table.querySelectorAll<HTMLInputElement>('.wb-select-cell>input[type=checkbox]')){const label=document.createElement('label');label.className='nt-check-target';input.before(label);label.append(input);}
  sync();
 }
 function sync(){
  if(!owner.enabled||life.dead)return;
  // Read all geometry before writing inherited properties. Alternating these
  // operations forced a fresh table/page layout for every column in the gallery.
  const viewport=table.closest<HTMLElement>('.wb-table-scroll'),selection=table.querySelector<HTMLElement>('thead .wb-select-cell')?.offsetWidth??0,first=table.querySelector<HTMLElement>('thead [data-first-column]')?.offsetWidth??0;
  const pinFirst=String(first+selection+96<(viewport?.clientWidth??0));
  const width=elastic?table.offsetWidth:0,height=measure?Math.min(table.offsetHeight,viewport?.clientHeight??table.offsetHeight):0;
  const heads=(elastic||measure)?[...table.querySelectorAll<HTMLElement>('thead [data-column]')].map(head=>({head,width:head.offsetWidth})):[];
  const property=(node:HTMLElement,name:string,value:string)=>{if(node.style.getPropertyValue(name)!==value)node.style.setProperty(name,value);};
  property(root,'--nt-selection-offset',selection+'px');if(root.dataset.ntPinFirst!==pinFirst)root.dataset.ntPinFirst=pinFirst;
  if(elastic&&width>0)property(root,'--nt-measured-table-width',width+'px');
  if(measure)property(table,'--nt-table-height',height+'px');
  const sorted=table.querySelector<HTMLElement>('thead [aria-sort]')?.dataset.column;
  for(const cell of table.querySelectorAll<HTMLElement>('[data-column]'))cell.toggleAttribute('data-order-source',!!sorted&&cell.dataset.column===sorted);
  if(elastic)for(const {head,width} of heads){const base=baselines.get(head.dataset.column!)??160,strain=Math.min(1,Math.max(-1,(width-base)/base));for(const cell of table.querySelectorAll<HTMLElement>('[data-column]'))if(cell.dataset.column===head.dataset.column)property(cell,'--nt-column-strain',String(strain));}
  if(measure)for(const {head,width} of heads){let output=head.querySelector<HTMLOutputElement>('.nt-column-measure');if(!output){output=document.createElement('output');output.className='nt-column-measure';output.setAttribute('aria-hidden','true');head.querySelector('.wb-th-content')!.append(output);}const text=width+' px';if(output.textContent!==text)output.textContent=text;}
  if(cellFocus)for(const tr of rows())tr.toggleAttribute('data-reading-row',!!row&&tr.dataset.row===row);
  if(columns||cellFocus)for(const cell of table.querySelectorAll<HTMLElement>('[data-column]'))cell.toggleAttribute('data-column-focus',!!column&&cell.dataset.column===column);
 }

 if(columns||cellFocus){
  function focus(event:Event){
   const target=event.target as Element;
   const nextColumn=target.closest<HTMLElement>('[data-column]')?.dataset.column;
   const nextRow=target.closest<HTMLElement>('[data-row]')?.dataset.row;
   if(column===nextColumn&&row===nextRow)return;
   column=nextColumn;row=nextRow;sync();
  }
  function leave(){
   if(!table.matches(':hover,:focus-within')){column=undefined;row=undefined;sync();}
  }
  table.addEventListener('pointerover',focus,{passive:true,signal:life.signal});
  table.addEventListener('focusin',focus,{signal:life.signal});
  table.addEventListener('pointerleave',leave,{signal:life.signal});
  table.addEventListener('focusout',()=>queueMicrotask(leave),{signal:life.signal});
 }
 const resize=owner.enabled&&typeof ResizeObserver!=='undefined'?new ResizeObserver(sync):undefined;resize?.observe(table);const scroll=table.closest('.wb-table-scroll');if(scroll)resize?.observe(scroll);life.cleanup(()=>resize?.disconnect());
 return{capture,paint};
}
