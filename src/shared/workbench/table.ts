import {createTableMotion} from './collection-motion.ts';
import {escape as h,icon,art,unique,identity,seed,owned,lifecycle,emit,clamp,type WorkbenchAPI} from './core.ts';
import {tableRows,type DataRow,type DataColumn,type TableSort} from './model.ts';
export type {DataRow,DataColumn,TableSort};
export interface RowAction {id:string;label:string;icon?:string;danger?:boolean;}
export interface TableOptions {
 label?:string;description?:string;rows?:DataRow[];columns?:DataColumn[];rowActions?:RowAction[];
 query?:string;defaultQuery?:string;sort?:TableSort|null;defaultSort?:TableSort;
 selected?:string[];defaultSelected?:string[];selectable?:boolean;isRowSelectable?:(row:DataRow)=>boolean;
 page?:number;defaultPage?:number;pageSize?:number;manual?:boolean;rowCount?:number;
 comparisonFirst?:boolean;columnControls?:boolean;resizeMode?:'independent'|'redistribute';pageIndex?:boolean;scrollControl?:boolean;rowNumbers?:boolean;selectionColumnWidth?:number;actionColumnWidth?:number;loading?:boolean;error?:string;disabled?:boolean;resizable?:boolean;stickyFirst?:boolean;compact?:boolean;
 onQueryChange?:(query:string)=>void;onSortChange?:(sort:TableSort|null)=>void;
 onSelectionChange?:(ids:string[])=>void;onPageChange?:(page:number)=>void;
 onColumnResize?:(widths:Record<string,number>)=>void;onRowAction?:(action:RowAction,row:DataRow)=>void;
}
export interface TableState {query:string;sort:TableSort|null;selected:string[];page:number;pageSize:number;total:number;pages:number;widths:Record<string,number>;}
export function tableMarkup(options:TableOptions={},prefix='wb-table'){
 return `<div class="wb-data-frame">${art('table')}<header class="wb-data-heading"><div class="wb-data-title"><h3 id="${prefix}-heading">${h(options.label??'データ一覧')}</h3><span class="wb-data-total"></span><p${options.description?'':' hidden'}>${h(options.description??'')}</p></div><div class="wb-overview" role="group" aria-label="このページの集計" hidden></div></header><div class="wb-data-toolbar"><label class="wb-table-search">${icon('search')}<input type="search" placeholder="一覧を検索" aria-label="一覧を検索" value="${h(options.query??options.defaultQuery??'')}" autocomplete="off"></label><div class="wb-data-selection" hidden><span></span><button type="button" data-table-clear>解除</button></div></div><div class="wb-table-scroll" tabindex="0" aria-label="横スクロールできる表"><table aria-labelledby="${prefix}-heading"><caption class="wb-sr">${h(options.label??'データ一覧')}。列見出しのボタンで並べ替えできます。</caption><colgroup></colgroup><thead></thead><tbody></tbody></table></div><div class="wb-table-scroll-control" hidden><span>列の表示位置</span><input type="range" min="0" max="100" step="0.1" value="0" aria-label="列の表示位置"><output>0%</output></div><nav class="wb-table-page-index" aria-label="ページ索引" hidden></nav><p class="wb-data-status" role="status"></p><footer class="wb-data-footer"><span class="wb-page-summary"></span><nav aria-label="一覧のページ送り"><button type="button" data-table-page="prev" aria-label="前のページ">${icon('chevron')}</button><output></output><button type="button" data-table-page="next" aria-label="次のページ">${icon('chevron')}</button></nav></footer></div>`;
}
export function createDataTable(root:HTMLElement,provided:TableOptions={}):WorkbenchAPI<TableOptions,TableState>{
 let options=seed(root,provided),rows=unique(options.rows??[]),columns=unique(options.columns??[]),query=options.query??options.defaultQuery??'',sort=options.sort!==undefined?options.sort:options.defaultSort??null;
 let selected=new Set(options.selected??options.defaultSelected??[]),page=options.page??options.defaultPage??1,widths:Record<string,number>={},visible:DataRow[]=[],total=rows.length,pages=1,composing=false;
 const life=lifecycle(root),host=owned(root),uid=identity('wb-table');host.innerHTML=tableMarkup(options,uid);
 const table=host.querySelector<HTMLTableElement>('table')!,thead=table.tHead!,tbody=table.tBodies[0],colgroup=table.querySelector('colgroup')!,input=host.querySelector<HTMLInputElement>('input[type=search]')!;
 const overview=host.querySelector<HTMLElement>('.wb-overview')!;
 const skin=getComputedStyle(root);
 const requestedMode=skin.getPropertyValue('--wb-overview').trim();
 const layout=skin.getPropertyValue('--wb-reading').trim();
 const mode=['badge','progress','number','folio'].includes(requestedMode)?requestedMode:'';
 let markForRow:number[]=[];
 const frame=host.querySelector<HTMLElement>('.wb-data-frame')!;
 frame.dataset.overview=mode||'plain';
 frame.dataset.reading=layout;
 const canMove=()=>!life.reduced&&!document.hidden&&root.dataset.wbPaused!=='true'&&root.dataset.wbVisible!=='false';
 const totalLabel=host.querySelector<HTMLElement>('.wb-data-total')!;
 const description=host.querySelector<HTMLElement>('.wb-data-title p')!;
 // These layouts expose the current row rather than a second copy of the page totals.
 const inspect=layout==='crosshair'||layout==='marker';
 const inspector=document.createElement('div');
 inspector.className='wb-cell-inspector';
 const position=document.createElement('span'),detail=document.createElement('strong');
 if(inspect){
  inspector.setAttribute('aria-hidden','true');
  inspector.append(position,detail);
  overview.before(inspector);
  const follow=(event:Event)=>{
   const target=event.target as Element;
   if(event.type==='pointerleave'||event.type==='focusout'){
    const other=event.type==='pointerleave'?tbody.querySelector(':focus'):tbody.querySelector('td:hover');
    readCell(other);
   }else readCell(target);
  };
  for(const event of ['pointerover','pointerleave','focusin','focusout'])tbody.addEventListener(event,follow,{signal:life.signal});
 }
 function readCell(target:Element|null){
  const row=target?.closest('tr')??tbody.querySelector<HTMLTableRowElement>('tr[data-selected=true]')??tbody.querySelector<HTMLTableRowElement>('tr[data-row]');
  inspector.hidden=!row;
  if(!row)return;
  const number=(page-1)*Math.round(clamp(options.pageSize??5,1,500))+row.sectionRowIndex+1;
  const name=row.querySelector<HTMLElement>('[data-first-column]')?.textContent??'';
  const cell=target?.closest<HTMLTableCellElement>('td[data-column]');
  const label=cell&&columns.find(c=>c.id===cell.dataset.column)?.label;
  const compare=layout==='crosshair'&&label&&!cell?.hasAttribute('data-first-column');
  position.textContent=String(number).padStart(2,'0')+(compare?'  /  '+name:'');
  detail.textContent=compare?label+'   '+cell?.textContent:name;
  detail.title=detail.textContent;
 }
 // Summaries describe the visible page, including when paging is server-side.
 // Never infer units or aggregations from custom-formatted fields.
 function renderOverview(){
  description.textContent=options.description??'';
  description.hidden=!options.description;
  markForRow=[];
  overview.hidden=true;
  overview.replaceChildren();
  if(!mode||options.loading||options.error||!visible.length)return;
  if(mode==='folio'){
   const ticks=pages<=12?Array.from({length:pages},(_,i)=>
    `<i${i+1===page?' data-current':''}></i>`).join(''):'';
   overview.innerHTML=`<span class="wb-folio"><span>PAGE</span><strong>${String(page).padStart(2,'0')}</strong><span>/ ${pages}</span></span><span aria-hidden="true" class="wb-leaves">${ticks}</span>`;
  }else{
   const field=columns.find(c=>c.kind===mode&&!c.format);
   if(!field)return;
   const values=visible.map(row=>row[field.id]);
   if(mode==='badge'){
    const counts=new Map<string,number>();
    for(const value of values){
     const label=String(value??'—');
     if(label.length>12)return;
     counts.set(label,(counts.get(label)??0)+1);
     if(counts.size>3)return;
    }
    const keys=[...counts.keys()];
    markForRow=values.map(v=>keys.indexOf(String(v??'—')));
    overview.innerHTML=[...counts].map(([label,n],i)=>`<span class="wb-tally" style="--share:${n/visible.length*100}%" data-mark="${i}"><strong>${n}</strong>${h(label)}</span>`).join('');
   }else{
    if(values.some(v=>typeof v!=='number'||!Number.isFinite(v)))return;
    const numbers=values as number[];
    const progress=mode==='progress';
    const low=Math.min(...numbers),high=Math.max(...numbers);
    const range=low===high?String(low):low+'–'+high;
    const summary=progress?Math.round(numbers.reduce((sum,n)=>sum+clamp(n,0,100),0)/numbers.length)+'%':range;
    const max=progress?100:Math.max(0,high);
    const min=progress?0:Math.min(0,low);
    const average=progress?Number.parseInt(summary,10):0;
    const levels=numbers.map(n=>clamp((n-min)/(max-min||1)*100,0,100));
    const bars=numbers.length<=(progress?16:8)?numbers.map((n,i)=>{
     const height=levels[i];
     return `<i style="--level:${height}%" data-mark="${i}" data-picked="${selected.has(visible[i].id)}"></i>`;
    }).join(''):'';
    let plot=`<span class="wb-plot" aria-hidden="true">${bars}</span>`;
    if(progress&&layout==='dial'){
     plot=`<span class="wb-dial" aria-hidden="true" style="--mean:${average}%"></span>`;
    }else if(progress&&layout==='profile'&&numbers.length<=16){
     // One point per displayed record, in table order. Never interpolate data.
     const points=levels.map((level,i)=>[levels.length===1?68:6+i*124/(levels.length-1),44-level*.38]);
     plot=`<svg class="wb-profile" viewBox="0 0 136 50" aria-hidden="true">
      <polyline points="${points.map(pair=>pair.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.5"/>
      ${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3" data-mark="${i}" data-picked="${selected.has(visible[i].id)}"/>`).join('')}
     </svg>`;
    }
    overview.innerHTML=`<span class="wb-readout">${h(field.label)} · ${progress?'平均':'範囲'}<strong>${summary}</strong></span>${plot}`;
   }
  }
  overview.hidden=false;
 }
 if(mode==='progress'||mode==='number'||mode==='badge'){
  const highlight=(event:Event)=>{
   const row=tbody.querySelector<HTMLTableRowElement>('tr:hover')??(event.type==='focusout'?null:tbody.querySelector<HTMLTableRowElement>('tr:focus-within'));
   const index=row?.sectionRowIndex??-1;
   const current=overview.querySelector('[data-active]');
   const next=row?overview.querySelector(`[data-mark="${markForRow[index]??index}"]`):null;
   if(current===next)return;
   current?.removeAttribute('data-active');
   next?.setAttribute('data-active','');
  };
  for(const event of ['pointerover','pointerleave','focusin','focusout'])tbody.addEventListener(event,highlight,{signal:life.signal});
 }
 // Keep the original table, native scrollbar and keyboard resize handles.
 // The compact navigator targets actual column boundaries after sort/resize.
 const jumps=document.createElement('div');
 jumps.className='wb-column-jumps';
 jumps.hidden=true;
 jumps.innerHTML=`<button type="button" aria-label="前の列へ">${icon('chevron')}</button><span aria-hidden="true"><i></i></span><button type="button" aria-label="次の列へ">${icon('chevron')}</button>`;
 host.querySelector('.wb-data-toolbar')!.append(jumps);
 const [back,forward]=jumps.querySelectorAll('button');
 const thumb=jumps.querySelector('i')!;
 const expression=createTableMotion(root,table,life);
 const columnControls=document.createElement('fieldset');columnControls.className='wb-column-controls';columnControls.setAttribute('aria-label','列幅の調整');columnControls.hidden=true;host.querySelector('.wb-data-frame')!.append(columnControls);
 const scroll=host.querySelector<HTMLElement>('.wb-table-scroll')!;
 let controlObserver:ResizeObserver|undefined;
 const scrollControl=host.querySelector<HTMLElement>('.wb-table-scroll-control')!,columnRange=scrollControl.querySelector<HTMLInputElement>('input')!,columnOutput=scrollControl.querySelector<HTMLOutputElement>('output')!,pageIndex=host.querySelector<HTMLElement>('.wb-table-page-index')!;
 function syncColumnScroll(){
  if(life.dead)return;
  const maximum=Math.max(0,scroll.scrollWidth-scroll.clientWidth);
  const position=Math.abs(scroll.scrollLeft);
  const value=maximum?Math.min(100,position/maximum*100):0;
  const inactive=!!options.disabled||!!options.loading;
  const useRange=!!options.scrollControl;
  jumps.hidden=useRange||maximum<2;
  if(!jumps.hidden){
   back.disabled=inactive||position<1;
   forward.disabled=inactive||position>=maximum-1;
   thumb.style.width=scroll.clientWidth/scroll.scrollWidth*100+'%';
   thumb.style.insetInlineStart=position/scroll.scrollWidth*100+'%';
  }
  scrollControl.hidden=!useRange;
  columnRange.disabled=!useRange||!maximum||inactive;
  if(columnRange.disabled&&document.activeElement===columnRange)scroll.focus({preventScroll:true});
  if(!useRange)return;
  const first=thead.querySelector<HTMLElement>('[data-first-column]'),selection=thead.querySelector<HTMLElement>('.wb-select-cell');
  const fixed=(options.stickyFirst!==false&&first?first.getBoundingClientRect().width:0)+(selection?.getBoundingClientRect().width??0);
  root.dataset.wbPinFirst=String(fixed+88<scroll.clientWidth);
  root.style.setProperty('--wb-fixed-columns-width',fixed+'px');
  columnRange.value=String(value);
  columnOutput.textContent=Math.round(value)+'%';
  columnRange.setAttribute('aria-valuetext',value<.1?'先頭の列':value>99.9?'末尾の列':`横の表示位置 ${Math.round(value)}%`);
 }
 function jump(next:boolean){
  const rtl=getComputedStyle(scroll).direction==='rtl';
  const limit=scroll.scrollWidth-scroll.clientWidth;
  const at=Math.abs(scroll.scrollLeft);
  const bounds=table.getBoundingClientRect();
  const scale=bounds.width/table.offsetWidth||1;
  let pinned=0;
  const stops=[0];
  for(const cell of thead.rows[0].cells){
   const style=getComputedStyle(cell),box=cell.getBoundingClientRect();
   if(style.position==='sticky'&&style.insetInlineStart!=='auto'){pinned+=box.width;continue;}
   stops.push(clamp(((rtl?bounds.right-box.right:box.left-bounds.left)-pinned)/scale,0,limit));
  }
  stops.push(limit);
  const target=next?stops.find(n=>n>at+1):stops.reverse().find(n=>n<at-1);
  if(target!==undefined)scroll.scrollTo({left:rtl?-target:target,behavior:canMove()?'smooth':'instant'});
 }
 back.addEventListener('click',()=>jump(false),{signal:life.signal});
 forward.addEventListener('click',()=>jump(true),{signal:life.signal});
 if(typeof ResizeObserver!=='undefined'){
  controlObserver=new ResizeObserver(syncColumnScroll);
  controlObserver.observe(scroll);
  controlObserver.observe(table);
 }
 scroll.addEventListener('scroll',syncColumnScroll,{signal:life.signal,passive:true});columnRange.addEventListener('input',()=>{if(life.dead||columnRange.disabled)return;const maximum=Math.max(0,scroll.scrollWidth-scroll.clientWidth),next=maximum*Number(columnRange.value)/100;scroll.scrollLeft=getComputedStyle(root).direction==='rtl'?-next:next;syncColumnScroll();},{signal:life.signal});
 life.cleanup(()=>controlObserver?.disconnect());

 const translucent=getComputedStyle(root).getPropertyValue('--wb-translucent-cells').trim()==='1';
 let clipFrame=0;
 function updateClipping(){
  clipFrame=0;if(!translucent||life.dead)return;
  const heads=[...(thead.rows[0]?.cells??[])],first=heads.find(cell=>cell.hasAttribute('data-first-column'));
  const selection=heads.find(cell=>cell.classList.contains('wb-select-cell'));
  // Leave enough room to operate a scrolling column, even after column resizing.
  root.dataset.glassPinFirst=String(!!first&&first.getBoundingClientRect().width+(selection?.getBoundingClientRect().width??0)<=scroll.clientWidth-144);
  const rtl=getComputedStyle(root).direction==='rtl';
  const pinned=heads.filter(cell=>{const s=getComputedStyle(cell);return s.position==='sticky'&&s.insetInlineStart!=='auto';});
  const edge=pinned.length?(rtl?Math.min(...pinned.map(c=>c.getBoundingClientRect().left)):Math.max(...pinned.map(c=>c.getBoundingClientRect().right))):null;
  const cuts=heads.map(cell=>{const box=cell.getBoundingClientRect();return edge===null||pinned.includes(cell)?0:Math.max(0,Math.min(box.width,rtl?box.right-edge:edge-box.left));});
  const headerBottom=thead.getBoundingClientRect().bottom;
  for(const row of table.rows){const box=row.getBoundingClientRect(),top=row.parentElement===tbody?Math.max(0,Math.min(box.height,headerBottom-box.top)):0;
   [...row.cells].forEach((cell,index)=>{const cut=cuts[index]??0,value=top||cut?`inset(${top}px ${rtl?cut:0}px 0 ${rtl?0:cut}px)`:'none';if(cell.style.clipPath!==value)cell.style.clipPath=value;});
  }
 }
 const scheduleClipping=()=>{if(translucent&&!clipFrame)clipFrame=requestAnimationFrame(updateClipping);};
 scroll.addEventListener('scroll',scheduleClipping,{passive:true,signal:life.signal});
 const resize=translucent&&typeof ResizeObserver!=='undefined'?new ResizeObserver(scheduleClipping):undefined;resize?.observe(scroll);resize?.observe(table);
 window.addEventListener('resize',scheduleClipping,{signal:life.signal});
 life.cleanup(()=>{cancelAnimationFrame(clipFrame);resize?.disconnect();delete root.dataset.glassPinFirst;});
 let renderedColumnOrder='';
 const state=():TableState=>({query,sort,selected:[...selected],page,pageSize:Math.round(clamp(options.pageSize??5,1,500)),total,pages,widths:{...widths}});
 const selectable=(row:DataRow)=>!options.disabled&&(options.isRowSelectable?.(row)??true);
 function cell(column:DataColumn,row:DataRow){const value=row[column.id];if(column.format)return h(column.format(value,row));
  if(column.kind==='badge')return `<span class="wb-cell-badge" data-value="${h(String(value??'').toLowerCase())}"><i></i>${h(value??'—')}</span>`;
  if(column.kind==='progress'){const n=clamp(Number(value),0,100);return `<span class="wb-cell-progress"><span style="--wb-cell-progress:${n}%"><i></i></span><b>${Math.round(n)}%</b></span>`;}
  const text=String(value??'—'),term=query.trim();
  const offset=term&&!options.manual?text.toLowerCase().indexOf(term.toLowerCase()):-1;
  const content=offset<0?h(text):h(text.slice(0,offset))+'<mark>'+h(text.slice(offset,offset+term.length))+'</mark>'+h(text.slice(offset+term.length));
  return `<span class="wb-cell-text">${content}</span>`;
 }
 function applyWidths(){table.querySelectorAll<HTMLElement>('col[data-col]').forEach(col=>{const id=col.dataset.col!,width=columnWidth(id);col.style.width=width+'px';});table.querySelectorAll<HTMLElement>('[data-resize]').forEach(el=>el.setAttribute('aria-valuenow',String(columnWidth(el.dataset.resize!))));root.style.setProperty('--wb-configured-table-width',String(Array.from(colgroup.querySelectorAll<HTMLElement>('col')).reduce((sum,col)=>sum+(Number.parseFloat(col.style.width)||0),0))+'px');for(const field of columnControls.querySelectorAll<HTMLInputElement>('[data-table-width]'))if(document.activeElement!==field)field.value=String(columnWidth(field.dataset.tableWidth!));scheduleClipping();syncColumnScroll();}
 function paint(){
  const motion=expression.capture();
  host.querySelector<HTMLElement>('.wb-data-heading h3')!.textContent=options.label??'データ一覧';table.caption!.textContent=(options.label??'データ一覧')+'。列見出しのボタンで並べ替えできます。';
  const oldFocus=host.contains(document.activeElement)?(document.activeElement as HTMLElement).dataset.focusKey:undefined;
  const pageSize=Math.round(clamp(options.pageSize??5,1,500));
  const filtered=options.manual?[...rows]:tableRows(rows,columns,query,sort??undefined);total=options.manual?Math.max(0,options.rowCount??rows.length):filtered.length;pages=Math.max(1,Math.ceil(total/pageSize));page=Math.round(clamp(page,1,pages));visible=options.manual?filtered:filtered.slice((page-1)*pageSize,page*pageSize);
  const hasSelect=options.selectable!==false,actions=unique(options.rowActions??[]);
  const compared=options.comparisonFirst&&sort?columns.find(c=>c.id===sort?.key):undefined,viewColumns=compared?[compared,...columns.filter(c=>c!==compared)]:columns;
  root.dataset.wbComparisonFirst=String(!!options.comparisonFirst);
  const columnOrder=JSON.stringify(viewColumns.map(c=>c.id)),columnOrderChanged=!!renderedColumnOrder&&columnOrder!==renderedColumnOrder;renderedColumnOrder=columnOrder;
  root.dataset.wbCompact=String(!!options.compact);root.dataset.wbSticky=String(options.stickyFirst!==false);root.dataset.wbHasSelection=String(hasSelect);root.dataset.wbSorted=sort?.direction??'none';root.dataset.wbSelected=String(selected.size>0);
  input.disabled=!!options.disabled;if(input.value!==query&&!composing)input.value=query;
  // The author's control size determines the default action column; callers may override it.
  const authoredActionWidth=Number.parseFloat(getComputedStyle(root).getPropertyValue('--wb-action-column-width'));
  const selectionWidth=clamp(options.selectionColumnWidth??42,32,160),actionWidth=clamp(options.actionColumnWidth??(Number.isFinite(authoredActionWidth)?authoredActionWidth:92),44,640);const fullCols=(hasSelect?1:0)+(options.rowNumbers?1:0)+columns.length+(actions.length?1:0);root.dataset.wbRowNumbers=String(!!options.rowNumbers);root.style.setProperty('--wb-selection-column-width',selectionWidth+'px');
  colgroup.innerHTML=(hasSelect?`<col style="width:${selectionWidth}px">`:'')+(options.rowNumbers?`<col style="width:${Math.max(42,String(Math.max(total,(page-1)*pageSize+visible.length)).length*10+20)}px">`:'')+viewColumns.map(c=>`<col data-col="${h(c.id)}">`).join('')+(actions.length?`<col style="width:${actionWidth}px">`:'');
  const enabled=visible.filter(selectable),count=enabled.filter(r=>selected.has(r.id)).length;
  thead.innerHTML=`<tr>${hasSelect?`<th class="wb-select-cell"><input type="checkbox" data-table-all data-focus-key="select-all" aria-label="このページの選択可能な行をすべて選択" ${count===enabled.length&&count>0?'checked':''} ${!enabled.length||options.loading?'disabled':''}></th>`:''}${options.rowNumbers?'<th scope="col" class="wb-row-number" aria-label="表示位置">#</th>':''}${viewColumns.map((c,i)=>`<th scope="col" data-column="${h(c.id)}" ${i===0?'data-first-column':''} data-align="${c.align??(c.kind==='number'?'end':'start')}" ${sort?.key===c.id?`aria-sort="${sort.direction}"`:''}><div class="wb-th-content">${c.sortable!==false?`<button type="button" data-sort="${h(c.id)}" data-focus-key="sort-${h(c.id)}" ${options.disabled||options.loading?'disabled':''}><span>${h(c.label)}</span><span class="wb-sort-glyph" aria-hidden="true">${sort?.key===c.id?sort.direction==='ascending'?'↑':'↓':'↕'}</span></button>`:`<span>${h(c.label)}</span>`}${options.resizable!==false?`<span role="separator" tabindex="${options.disabled?-1:0}" aria-orientation="vertical" aria-label="${h(c.label)}の列幅" aria-valuemin="88" aria-valuemax="520" aria-valuenow="160" data-resize="${h(c.id)}" data-focus-key="resize-${h(c.id)}" class="wb-column-resizer"></span>`:''}</div></th>`).join('')}${actions.length?'<th scope="col" class="wb-row-actions-heading">操作</th>':''}</tr>`;
  const all=thead.querySelector<HTMLInputElement>('[data-table-all]');if(all)all.indeterminate=count>0&&count<enabled.length;
  const unavailable=options.loading||options.error;
  tbody.innerHTML=unavailable?`<tr><td colspan="${Math.max(1,fullCols)}" class="wb-data-empty">${options.error?h(options.error):'読み込み中…'}</td></tr>`:!visible.length?`<tr><td colspan="${Math.max(1,fullCols)}" class="wb-data-empty"><span>∅</span>該当するデータがありません。</td></tr>`:visible.map((row,i)=>`<tr data-row="${h(row.id)}" data-selected="${selected.has(row.id)}" style="--wb-row:${i}">${hasSelect?`<td class="wb-select-cell"><input type="checkbox" data-row-check="${h(row.id)}" data-focus-key="row-${h(row.id)}" aria-label="${h(String(row[columns[0]?.id]??row.id))} を選択" ${selected.has(row.id)?'checked':''} ${!selectable(row)?'disabled':''}></td>`:''}${options.rowNumbers?`<td class="wb-row-number"><span class="wb-row-position">${(page-1)*pageSize+i+1}</span></td>`:''}${viewColumns.map((c,n)=>`<td data-column="${h(c.id)}" ${n===0?'data-first-column':''} data-align="${c.align??(c.kind==='number'?'end':'start')}">${cell(c,row)}</td>`).join('')}${actions.length?`<td class="wb-row-actions"><div>${actions.map(a=>`<button type="button" data-action="${h(a.id)}" data-action-row="${h(row.id)}" data-focus-key="action-${h(row.id)}-${h(a.id)}" aria-label="${h(String(row[columns[0]?.id]??row.id))}：${h(a.label)}" title="${h(a.label)}" ${a.danger?'data-danger="true"':''} ${options.disabled?'disabled':''}>${icon(a.icon??'more')}</button>`).join('')}</div></td>`:''}</tr>`).join('');
  columnControls.hidden=!options.columnControls;
  if(options.columnControls)columnControls.innerHTML='<legend>列幅 / PX</legend>'+columns.map(c=>`<label><span>${h(c.label)}</span><input type="number" min="88" max="520" step="1" data-table-width="${h(c.id)}" data-focus-key="width-${h(c.id)}" aria-label="${h(c.label)}の列幅 px" ${options.disabled||options.resizable===false?'disabled':''}></label>`).join('');else columnControls.replaceChildren();
  applyWidths();if(columnOrderChanged&&options.comparisonFirst){scroll.scrollLeft=0;syncColumnScroll();}table.setAttribute('aria-busy',String(!!options.loading));
  if(layout==='index'||layout==='ticket'||layout==='spine'){
   for(const row of tbody.rows){
    const cell=row.querySelector<HTMLElement>('[data-first-column]');
    if(cell)cell.dataset.ordinal=String((page-1)*pageSize+row.sectionRowIndex+1).padStart(2,'0');
   }
  }
  const selectedUI=host.querySelector<HTMLElement>('.wb-data-selection')!;selectedUI.hidden=!selected.size;selectedUI.querySelector<HTMLButtonElement>('[data-table-clear]')!.disabled=!!options.disabled;selectedUI.querySelector('span')!.textContent=`${selected.size} 件選択`;
  renderOverview();
  if(inspect)readCell(tbody.querySelector('td:hover'));
  totalLabel.textContent=!overview.hidden&&mode!=='folio'?`全${total}件中 ${visible.length}件表示`:`${total} 件`;
  root.style.setProperty('--wb-page-digits',String(String(pages).length));pageIndex.hidden=!options.pageIndex;root.dataset.wbPageIndex=String(!!options.pageIndex);root.dataset.wbScrollControl=String(!!options.scrollControl);
  if(options.pageIndex){const entries=[...new Set([1,...Array.from({length:5},(_,i)=>Math.max(1,Math.min(pages,page-2+i))),pages])].sort((a,b)=>a-b);pageIndex.innerHTML=entries.map((n,i)=>`${i&&n-entries[i-1]>1?'<span class="wb-page-index-gap" aria-hidden="true">…</span>':''}<button type="button" data-table-page-index="${n}" data-focus-key="page-index-${n}" aria-label="ページ ${n}" ${n===page?'aria-current="page"':''} ${!total||options.disabled||options.loading?'disabled':''}><span>${n}</span><small>ページ</small></button>`).join('');}else pageIndex.replaceChildren();syncColumnScroll();

  host.querySelector<HTMLElement>('.wb-page-summary')!.textContent=total?`${(page-1)*pageSize+1}–${Math.min(page*pageSize,total)} / ${total}`:'0 / 0';
  host.querySelector('footer output')!.textContent=`${page} / ${pages}`;
  host.querySelector<HTMLButtonElement>('[data-table-page=prev]')!.disabled=page<=1||!!options.disabled||!!options.loading;
  host.querySelector<HTMLButtonElement>('[data-table-page=next]')!.disabled=page>=pages||!!options.disabled||!!options.loading;
  host.querySelector<HTMLElement>('.wb-data-status')!.textContent=options.error??(options.loading?'読み込み中…':sort?`${columns.find(c=>c.id===sort!.key)?.label??''}を${sort.direction==='ascending'?'昇順':'降順'}で表示。${total} 件。`:`${total} 件のデータ。`);
  expression.paint(motion,{rows,columns,page,selected:[...selected],disabled:!!options.disabled});
  if(oldFocus){const replacement=Array.from(host.querySelectorAll<HTMLElement>('[data-focus-key]')).find(el=>el.dataset.focusKey===oldFocus);if(replacement&&!replacement.matches(':disabled'))replacement.focus({preventScroll:true});else if(oldFocus.startsWith('deselect-')){const row=[...tbody.querySelectorAll<HTMLInputElement>('[data-row-check]')].find(e=>e.dataset.rowCheck===oldFocus.slice(9)&&!e.disabled);(row??input).focus({preventScroll:true});}else if(/^(resize|width|row|action|sort)-/.test(oldFocus)){scroll.focus({preventScroll:true});}else if(oldFocus.startsWith('page-index-')){const current=pageIndex.querySelector<HTMLButtonElement>('[aria-current=page]:not(:disabled)');(current??scroll).focus({preventScroll:true});}}
 }
 function setSelected(next:Set<string>){const ids=[...next];if(options.selected===undefined)selected=new Set(ids);options.onSelectionChange?.(ids);paint();life.pulse('selection');emit(root,{...state(),requestedSelection:ids});}
 function setPage(next:number){next=Math.round(clamp(next,1,pages));if(options.page===undefined)page=next;options.onPageChange?.(next);paint();life.pulse('page');emit(root,{...state(),requestedPage:next});}
 function setQuery(next:string){if(options.query===undefined)query=next;options.onQueryChange?.(next);if(options.page===undefined)page=1;options.onPageChange?.(1);paint();emit(root,{...state(),requestedQuery:next});}
 host.addEventListener('click',e=>{const target=e.target as Element;if(options.disabled)return;
  const sortButton=target.closest<HTMLElement>('[data-sort]');if(sortButton){const key=sortButton.dataset.sort!;const next:TableSort|null=sort?.key===key?(sort.direction==='ascending'?{key,direction:'descending'}:null):{key,direction:'ascending'};if(options.sort===undefined)sort=next;options.onSortChange?.(next);paint();life.pulse('sort');emit(root,{...state(),requestedSort:next});}
  const pageButton=target.closest<HTMLElement>('[data-table-page]');if(pageButton)setPage(page+(pageButton.dataset.tablePage==='next'?1:-1));
  const indexedPage=target.closest<HTMLButtonElement>('[data-table-page-index]');if(indexedPage&&!indexedPage.disabled)setPage(Number(indexedPage.dataset.tablePageIndex));
  if(target.closest('[data-table-clear]'))setSelected(new Set());
  const remove=target.closest<HTMLElement>('[data-table-deselect]');if(remove){const next=new Set(selected);next.delete(remove.dataset.tableDeselect!);setSelected(next);}
  const action=target.closest<HTMLElement>('[data-action]');if(action){const row=rows.find(r=>r.id===action.dataset.actionRow),item=options.rowActions?.find(a=>a.id===action.dataset.action);if(row&&item){options.onRowAction?.(item,row);host.querySelector<HTMLElement>('.wb-data-status')!.textContent=`${item.label}：${String(row[columns[0]?.id]??row.id)}`;emit(root,{...state(),action:{row:row.id,id:item.id}});}}
 },{signal:life.signal});
 host.addEventListener('change',e=>{const target=e.target as HTMLInputElement;if(options.disabled)return;if(target.matches('[data-table-width]')&&options.resizable!==false){commitColumnWidth(target);}if(target.matches('[data-row-check]')){const next=new Set(selected),id=target.dataset.rowCheck!;if(target.checked)next.add(id);else next.delete(id);setSelected(next);}if(target.matches('[data-table-all]')){const next=new Set(selected);visible.filter(selectable).forEach(row=>{if(target.checked)next.add(row.id);else next.delete(row.id);});setSelected(next);}},{signal:life.signal});
 input.addEventListener('compositionstart',()=>{composing=true;},{signal:life.signal});input.addEventListener('compositionend',()=>{composing=false;setQuery(input.value);},{signal:life.signal});input.addEventListener('input',()=>{if(!composing)setQuery(input.value);},{signal:life.signal});
 type Pair={id:string;width:number};
 function columnWidth(id:string){const c=columns.find(c=>c.id===id);return widths[id]??clamp(c?.width??(c?.kind==='number'?110:160),88,520);}
 function commitColumnWidth(field:HTMLInputElement){const id=field.dataset.tableWidth!,n=Number(field.value);if(field.value.trim()&&Number.isFinite(n)){changeWidth(id,n);options.onColumnResize?.({...widths});}field.value=String(columnWidth(id));}
 function neighbour(id:string):Pair|undefined{if(options.resizeMode!=='redistribute')return;const ids=[...colgroup.querySelectorAll<HTMLElement>('[data-col]')].map(c=>c.dataset.col!);const next=ids[ids.indexOf(id)+1];if(next)return{id:next,width:columnWidth(next)};}
 function changeWidth(id:string,target:number,pair:Pair|undefined=neighbour(id),original=columnWidth(id)){
  const total=original+(pair?.width??0);widths[id]=Math.round(clamp(target,pair?Math.max(88,total-520):88,pair?Math.min(520,total-88):520));if(pair)widths[pair.id]=total-widths[id];applyWidths();
 }
 let drag:{id:string;pointer:number;x:number;width:number;scale:number;pair?:Pair;node:HTMLElement}|null=null;
 const cancelDrag=()=>{const prior=drag;drag=null;if(prior?.node.hasPointerCapture(prior.pointer))prior.node.releasePointerCapture(prior.pointer);};
 host.addEventListener('pointerdown',e=>{const node=(e.target as Element).closest<HTMLElement>('[data-resize]');if(!node||options.disabled||e.button!==0)return;e.preventDefault();const id=node.dataset.resize!;drag={id,pointer:e.pointerId,x:e.clientX,width:columnWidth(id),scale:root.getBoundingClientRect().width/(root.offsetWidth||1)||1,pair:neighbour(id),node};node.setPointerCapture(e.pointerId);},{signal:life.signal});
 host.addEventListener('pointermove',e=>{if(!drag||drag.pointer!==e.pointerId)return;const rtl=getComputedStyle(root).direction==='rtl';changeWidth(drag.id,drag.width+(e.clientX-drag.x)/drag.scale*(rtl?-1:1),drag.pair,drag.width);},{signal:life.signal});
 const finish=()=>{if(!drag)return;cancelDrag();options.onColumnResize?.({...widths});emit(root,state());};host.addEventListener('pointerup',finish,{signal:life.signal});host.addEventListener('pointercancel',finish,{signal:life.signal});host.addEventListener('lostpointercapture',finish,{signal:life.signal});
 host.addEventListener('keydown',e=>{const field=(e.target as Element).closest<HTMLInputElement>('[data-table-width]');if(field&&e.key==='Enter'&&!options.disabled&&options.resizable!==false){e.preventDefault();commitColumnWidth(field);return;}const node=(e.target as Element).closest<HTMLElement>('[data-resize]');if(node&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)&&!options.disabled){e.preventDefault();const id=node.dataset.resize!,current=columnWidth(id);const rtl=getComputedStyle(root).direction==='rtl';changeWidth(id,e.key==='Home'?88:e.key==='End'?520:current+(e.key==='ArrowRight'?1:-1)*(rtl?-1:1)*(e.shiftKey?1:12));options.onColumnResize?.({...widths});}},{signal:life.signal});
 life.cleanup(cancelDrag);paint();
 return {getState:state,reset(){if(life.dead)return;query=options.query??options.defaultQuery??'';sort=options.sort!==undefined?options.sort:options.defaultSort??null;selected=new Set(options.selected??options.defaultSelected??[]);page=options.page??options.defaultPage??1;widths={};paint();},setPaused:life.setPaused,destroy:life.destroy,
 update(next){if(life.dead)return;cancelDrag();options={...options,...next};if(next.rows)rows=unique(next.rows);if(next.columns)columns=unique(next.columns);if(next.query!==undefined)query=next.query;if(next.sort!==undefined)sort=next.sort;if(next.selected!==undefined)selected=new Set(next.selected);if(next.page!==undefined)page=next.page;paint();}};
}
