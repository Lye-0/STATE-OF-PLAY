import {createCore,heading,syncHeading,q,escape,svg,uniqueId,type FoundationConfig,type FoundationOptions,type FoundationController,type FoundationValue} from './core.ts';
export function fileSize(bytes:number):string {
 const [factor,unit]:[number,string]=bytes>=1048576?[1048576,'MB']:bytes>=1024?[1024,'KB']:[1,'B'];
 return Number((bytes/factor).toFixed(2))+' '+unit;
}
export function accepted(file:Pick<File,'name'|'type'>,accept=''):boolean {const rules=accept.split(',').map(r=>r.trim().toLowerCase()).filter(Boolean);return !rules.length||rules.some(r=>r.startsWith('.')?file.name.toLowerCase().endsWith(r):r.endsWith('/*')?file.type.toLowerCase().startsWith(r.slice(0,-1)):file.type.toLowerCase()===r);}
export function renderUpload(o:FoundationOptions):string {
 const id=(o as FoundationConfig).id??'';
 if(!id.startsWith('lgc-')){
  const compact=['bordered-receive-dropzone','compact-attachment-upload','essential-dropzone',
   'file-list-dropzone','horizontal-file-dropzone','outline-dropzone','plain-file-upload',
   'soft-dropzone','warm-material-upload'].includes(id);
  return `<div class="ff-heading"><span data-ff-label>${escape(o.label)}</span><span data-batch aria-hidden="true"></span></div>
<p class="ff-description" data-ff-description>${escape(o.description)}</p>
<div class="ff-dropzone intake" data-drop>
 <input type="file" data-upload aria-label="${escape(o.label)}">
${compact?'':'<div class="intake-scene" aria-hidden="true"><i></i><i></i><i></i><b></b><em></em></div>'}
 <div class="intake-action"><span class="ff-upload-symbol" aria-hidden="true">${svg('upload')}</span><strong>ファイルを選択</strong></div>
 <span data-invite>ここにドロップ</span>
 <small data-upload-limits></small>
</div>
<p class="ff-upload-errors" data-upload-error role="status"></p><ul class="ff-upload-files" data-upload-files></ul>`;
 }
 return heading(o)+`<div class="ff-dropzone" data-drop><input type="file" data-upload aria-label="${escape(o.label)}"><span class="ff-upload-symbol" aria-hidden="true">${svg('upload')}</span><strong>ここにドロップ</strong><span>または <u>ファイルを選ぶ</u></span><small data-upload-limits></small></div><ul class="ff-upload-files" data-upload-files></ul><p class="ff-upload-errors" data-upload-error role="status"></p><p class="ff-footnote">ローカルで選択・確認。送信処理はアプリ側へ接続します。</p>`;}
export function mountUpload(root:HTMLElement,config:FoundationConfig,options:FoundationOptions={}):FoundationController {
 const c=createCore(root,config,options,v=>Array.isArray(v)?v.filter((x):x is File=>x instanceof File):[]);if(!root.querySelector('[data-upload]'))root.innerHTML=renderUpload(c.options);
 const input=q<HTMLInputElement>(root,'[data-upload]'),zone=q(root,'[data-drop]'),list=q(root,'[data-upload-files]'),error=q(root,'[data-upload-error]');input.id=uniqueId('sop-files');
 const scene=zone.querySelector<HTMLElement>('.intake-scene');
 const invite=zone.querySelector<HTMLElement>('[data-invite]');
 const limits=q(root,'[data-upload-limits]');
 limits.id=input.id+'-limits';error.id=input.id+'-error';
 input.setAttribute('aria-describedby',limits.id+' '+error.id);
 function dragging(active:boolean){
  zone.dataset.dragging=String(active);
  if(invite)invite.textContent=active?'離して追加':'ここにドロップ';
 }
 // Thumbnails use the same local object URLs as the list. No second file read.
 let pinned:File|undefined;
 function preview(file?:File){
  if(!scene)return;
  const plate=q(scene,'b');
  const url=file&&urls.get(file);
  plate.style.backgroundImage=url?'url("'+url+'")':'';
  plate.textContent=file&&!url?(file.name.split('.').pop()||'FILE').slice(0,5).toUpperCase():'';
  scene.dataset.preview=file?(url?'image':'type'):'empty';
 }
 const urls=new Map<File,string>();let dragDepth=0;
 const receipt=document.createElement('div');
 receipt.className='ff-receipt';receipt.setAttribute('role','status');
 list.before(receipt);
 c.cleanup(()=>receipt.remove());
 const selected=()=>c.data as File[];
 function add(files:File[]){if(c.options.disabled||c.options.readOnly)return;const o=c.options,errors:string[]=[],next=o.multiple?[...selected()]:[];const maxFiles=o.multiple?o.maxFiles??6:1;
  for(const file of files){if(!accepted(file,o.accept)){errors.push(`${file.name}: 形式が対象外です。`);continue;}if(file.size>(o.maxBytes??10*1024*1024)){errors.push(`${file.name}: サイズの上限を超えています。`);continue;}if(next.some(f=>f.name===file.name&&f.size===file.size&&f.lastModified===file.lastModified))continue;if(next.length>=maxFiles){errors.push(`選択できるのは${maxFiles}ファイルまでです。`);break;}next.push(file);}
  error.textContent=errors.join(' ');
  if(!files.length||!o.multiple&&!next.length||o.multiple&&next.length===selected().length){c.sync('value');return;}
  c.send(next);
 }
 c.sync=reason=>{syncHeading(c);
  const batch=selected();
  const o=c.options;
  const capacity=o.multiple?o.maxFiles??6:1;
  const counter=root.querySelector<HTMLElement>('[data-batch]');
  if(counter)counter.textContent=o.multiple?String(batch.length).padStart(2,'0')+' / '+String(capacity).padStart(2,'0'):'';
  receipt.textContent=batch.length?batch.length+' 件を選択中　/　'+fileSize(batch.reduce((sum,f)=>sum+f.size,0)):'';
  input.disabled=!!o.disabled||!!o.readOnly;input.multiple=!!o.multiple;input.accept=o.accept??'';
  if(o.name)input.name=o.name;else input.removeAttribute('name');
  input.required=!!o.required;input.setAttribute('aria-label',o.label??'ファイル選択');
  const formats=o.accept?.split(',').map(t=>t.trim().replace(/^\./,'').toUpperCase()).join('  ');
  limits.textContent=(formats||'すべての形式')+'  ·  各 '+fileSize(o.maxBytes??10*1024*1024)+' まで';
  for(const [file,url]of urls)if(!selected().includes(file)){URL.revokeObjectURL(url);urls.delete(file);}
  for(const file of selected())if(/^image\/(png|jpeg|webp|gif|avif)$/.test(file.type)&&!urls.has(file))urls.set(file,URL.createObjectURL(file));
  if(pinned&&!batch.includes(pinned))pinned=undefined;
  preview(pinned??batch.at(-1));
  list.innerHTML=batch.map((file,i)=>{
   const thumbnail=urls.has(file)?`<img src="${escape(urls.get(file))}" alt="">`:svg('file');
   const name=escape(file.name);
   const thumb=scene&&batch.length>1
    ?`<button type="button" class="ff-file-preview" data-inspect="${i}" aria-pressed="${pinned===file}" aria-label="${name} をプレビューに固定" ${o.disabled?'disabled':''}>${thumbnail}</button>`
    :`<span class="ff-file-preview">${thumbnail}</span>`;
   return `<li>${thumb}<span><strong>${name}</strong><small>${fileSize(file.size)} · 未送信</small></span><button type="button" data-file-remove="${i}" aria-label="${name} を削除" ${o.disabled||o.readOnly?'disabled':''}>${svg('close')}</button></li>`;
  }).join('');
  // Keep native FormData and displayed selection in agreement, including removals and drops.
  try{const transfer=new DataTransfer();selected().forEach(file=>transfer.items.add(file));input.files=transfer.files;}catch{/* Use getData()/onDataChange in browsers without writable FileList. */}
  if(reason==='reset')error.textContent='';
  if(reason==='reset'||input.disabled){dragDepth=0;dragging(false);}
  zone.dataset.filled=String(selected().length>0);
  const title=q(zone,'strong');
  title.textContent=o.placeholder||(selected().length?(o.multiple?'ファイルを追加':'ファイルを変更'):'ファイルを選ぶ');
  if(!invite)q(zone,':scope > span:not(.ff-upload-symbol)').textContent='ここにドロップもできます';
 };
 if(scene){
  const inspect=(event:Event)=>{
   const row=(event.target as Element).closest('li');
   if(row)preview(selected()[Array.from(list.children).indexOf(row)]);
  };
  c.on(list,'click',event=>{
   const button=(event.target as Element).closest<HTMLElement>('[data-inspect]');
   if(!button||c.options.disabled)return;
   const file=selected()[Number(button.dataset.inspect)];
   pinned=pinned===file?undefined:file;
   list.querySelectorAll('[data-inspect]').forEach(el=>el.setAttribute('aria-pressed',String(!!pinned&&el===button)));
   preview(pinned??selected().at(-1));
  });
  const restore=()=>preview(pinned??selected().at(-1));
  c.on(list,'pointerover',inspect);c.on(list,'focusin',inspect);
  c.on(list,'pointerleave',restore);c.on(list,'focusout',restore);
 }
 c.on(input,'change',()=>add(Array.from(input.files??[])));c.on(list,'click',event=>{const b=(event.target as Element).closest<HTMLElement>('[data-file-remove]');if(b){error.textContent='';const index=Number(b.dataset.fileRemove);c.send(selected().filter((_,i)=>i!==index));input.focus();}});
 c.on(zone,'dragenter',event=>{event.preventDefault();if(c.options.disabled||c.options.readOnly)return;dragDepth++;dragging(true);});c.on(zone,'dragover',event=>event.preventDefault());c.on(zone,'dragleave',()=>{dragDepth=Math.max(0,dragDepth-1);if(!dragDepth)dragging(false);});c.on(zone,'drop',event=>{event.preventDefault();dragDepth=0;dragging(false);add(Array.from((event as DragEvent).dataTransfer?.files??[]));});
 c.on(document,'dragend',()=>{dragDepth=0;dragging(false);});
 c.cleanup(()=>{for(const url of urls.values())URL.revokeObjectURL(url);urls.clear();});c.sync('initial');return c;
}
