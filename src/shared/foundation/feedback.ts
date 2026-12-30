import {progressRange,progressFraction,progressPercent} from './progress-range.ts';
import {createCore,heading,syncHeading,q,escape,svg,uniqueId,makeOverlay,prepareHintPanel,type FoundationConfig,type FoundationOptions,type FoundationController} from './core.ts';
import {createToast} from './notice.ts';
export {renderToast} from './notice.ts';
export const mountToast=createToast({
 createNoticeArtwork:el=>el.classList.add('ff-live'),
 revealNotice(el,_,reduced){
  if(reduced)return [];
  const from=getComputedStyle(el).getPropertyValue('--arrival').trim()||'translateY(6px)';
  return [el.animate([{opacity:0,transform:from},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.18,.85,.25,1)'})];
 },
 retireNotice(el){
  return el.animate([{opacity:getComputedStyle(el).opacity,transform:getComputedStyle(el).transform},{opacity:0,transform:'translateY(4px) scale(.98)'}],{duration:165,fill:'forwards',easing:'ease-in'});
 }
});
export function renderHint(o:FoundationOptions):string {return heading(o)+`<button type="button" class="ff-action ff-hint-trigger" data-hint-trigger>${svg('info')} <span>${escape(o.label??'詳しく見る')}</span> ${svg('spark')}</button><div class="ff-floating ff-hint-panel" data-hint-panel><div class="ff-hint-heading">${svg('spark')}<strong>${escape(o.label??'光を、やわらかく。')}</strong></div><p data-hint-content>${escape(o.content??'必要な情報を、必要な場所に。操作の前に、意図と使い方を確認できます。')}</p><div class="ff-hint-actions"><label class="ff-hint-checkbox"><input type="checkbox">次回から非表示</label><button type="button" class="ff-action" data-hint-action>確認</button></div></div>`;}
export function mountHint(root:HTMLElement,config:FoundationConfig,options:FoundationOptions={}):FoundationController {
 const c=createCore(root,config,options);if(!root.querySelector('[data-hint-trigger]'))root.innerHTML=renderHint(c.options);
 const trigger=q<HTMLButtonElement>(root,'[data-hint-trigger]'),panel=q<HTMLElement>(root,'[data-hint-panel]'),uid=uniqueId('sop-hint');panel.id=uid;prepareHintPanel(panel);
 const overlay=makeOverlay(c,panel,trigger,c.options.placement??'top',trigger,()=>hide());let closeTimer=0,focusTimer=0,escapeDismissed=false;
 function show(){if(c.dead||c.options.disabled)return;clearTimeout(closeTimer);overlay.show();if(!overlay.open)return;if(c.options.interactive){if(!root.contains(document.activeElement))trigger.focus({preventScroll:true});trigger.setAttribute('aria-expanded','true');}else{trigger.setAttribute('aria-describedby',uid);trigger.removeAttribute('aria-expanded');}}
 function hide(){clearTimeout(closeTimer);overlay.hide();if(c.options.interactive)trigger.setAttribute('aria-expanded','false');else{trigger.removeAttribute('aria-describedby');trigger.removeAttribute('aria-expanded');}}
 const later=()=>{clearTimeout(closeTimer);closeTimer=window.setTimeout(()=>{if(!root.contains(document.activeElement))hide();},160);};
 c.on(trigger,'pointerenter',()=>{if(!c.options.interactive&&!escapeDismissed)show();});c.on(trigger,'pointerleave',()=>{escapeDismissed=false;if(!c.options.interactive)later();});c.on(trigger,'focus',()=>{if(!c.options.interactive&&!escapeDismissed)show();});
 c.on(trigger,'click',()=>c.options.interactive&&overlay.open?hide():show());c.on(panel,'pointerenter',()=>clearTimeout(closeTimer));c.on(panel,'pointerleave',()=>{if(!c.options.interactive)later();});
 c.on(root,'focusout',event=>{
  clearTimeout(focusTimer);const next=(event as FocusEvent).relatedTarget;
  // A trusted pointer focus transfer can run microtasks while activeElement is
  // temporarily body, before the panel's native input receives focus.
  if(next instanceof Node){if(!root.contains(next)){escapeDismissed=false;hide();}return;}
  focusTimer=window.setTimeout(()=>{if(!c.dead&&!root.contains(document.activeElement)){escapeDismissed=false;hide();}},0);
 });
 c.on(document,'pointerdown',event=>{if(overlay.open&&!root.contains(event.target as Node))hide();},{capture:true});
 c.on(document,'keydown',event=>{const e=event as KeyboardEvent;if(e.key==='Escape'&&overlay.open){e.preventDefault();e.stopPropagation();const inside=panel.contains(document.activeElement);escapeDismissed=true;hide();if(inside)trigger.focus({preventScroll:true});}},{capture:true});
 const action=panel.querySelector('[data-hint-action]');if(action)c.on(action,'click',()=>{const remember=q<HTMLInputElement>(panel,'input[type=checkbox]');
 c.options.onAction?.(remember.checked?'hide':'show');hide();trigger.focus({preventScroll:true});});
 c.sync=()=>{syncHeading(c);trigger.disabled=!!c.options.disabled;panel.setAttribute('role',c.options.interactive?'dialog':'tooltip');panel.setAttribute('aria-label',c.options.label??'補足');q(panel,'.ff-hint-heading strong').textContent=c.options.label??'補足';
 trigger.querySelector('span')!.textContent=c.options.label??'詳しく見る';const controls=q<HTMLElement>(panel,'.ff-hint-actions');
 if(!c.options.interactive&&controls.contains(document.activeElement))trigger.focus({preventScroll:true});
 controls.hidden=!c.options.interactive;
 if(!c.options.interactive){
  trigger.removeAttribute('aria-controls');trigger.removeAttribute('aria-haspopup');trigger.removeAttribute('aria-expanded');
  if(overlay.open)trigger.setAttribute('aria-describedby',uid);
 }
 if(c.options.interactive){trigger.removeAttribute('aria-describedby');trigger.setAttribute('aria-controls',uid);trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded',String(overlay.open));}q(panel,'[data-hint-content]').textContent=c.options.content??'必要な情報を、必要な場所に。操作の前に、意図と使い方を確認できます。';if(c.options.disabled)hide();else if(overlay.open)overlay.position();};
 c.show=show;c.hide=hide;c.cleanup(()=>{clearTimeout(closeTimer);clearTimeout(focusTimer);});c.sync('initial');return c;
}
export function renderProgress(o:FoundationOptions):string {return heading(o)+`<div class="ff-progress-visual"><div class="ff-progress-track" aria-hidden="true"><span class="ff-progress-fill"></span></div><div class="ff-progress-ring" aria-hidden="true"><svg viewBox="0 0 120 120"><circle class="ff-ring-base" cx="60" cy="60" r="51"/><circle class="ff-ring-value" cx="60" cy="60" r="51" pathLength="100"/></svg></div><output class="ff-reading" data-progress-reading>0<small>%</small></output></div><progress data-progress max="100" value="0" class="ff-sr" aria-label="${escape(o.label)}"></progress><div class="ff-process-steps" aria-hidden="true"><span>01 準備</span><span>02 処理</span><span>03 完了</span></div>`;}
export function mountProgress(root:HTMLElement,config:FoundationConfig,options:FoundationOptions={}):FoundationController {
 const c=createCore(root,config,options,v=>typeof v==='number'&&Number.isFinite(v)?v:0);if(!root.querySelector('[data-progress]'))root.innerHTML=renderProgress(c.options);
 const progress=q<HTMLProgressElement>(root,'[data-progress]');
 const text=q(root,'[data-progress-reading]');
 const steps=root.querySelectorAll<HTMLElement>('.ff-process-steps span');
 c.sync=()=>{
  syncHeading(c);
  const o=c.options,[min,max]=progressRange(o),fraction=progressFraction(c.data,o);
  root.dataset.indeterminate=String(!!o.indeterminate);
  root.dataset.complete=String(!o.indeterminate&&fraction===1);
  root.style.setProperty('--ff-progress',String(o.indeterminate?0:fraction*100));
  progress.max=max-min;
  progress.setAttribute('aria-label',o.label??'進捗');
  if(o.indeterminate)progress.removeAttribute('value');
  else progress.value=fraction*(max-min);
  text.innerHTML=o.indeterminate?'…':`${progressPercent(fraction)}<small>%</small>`;
  steps.forEach((step,i)=>{
   step.dataset.active=String(!o.indeterminate&&fraction>=[0,.35,1][i]);
  });
 };
 c.sync('initial');return c;
}
export function renderLoader(o:FoundationOptions):string {return heading(o)+`<div class="ff-loader-art" aria-hidden="true"><div class="ff-orbit o1"></div><div class="ff-orbit o2"></div><div class="ff-orbit o3"></div><span class="ff-loader-core"></span><div class="ff-loader-bars">${Array.from({length:12},(_,i)=>`<i style="--i:${i}"></i>`).join('')}</div></div><span class="ff-loader-label" role="status" data-loader-label>${escape(o.content??'読み込み中…')}</span>`;}
export function mountLoader(root:HTMLElement,config:FoundationConfig,options:FoundationOptions={}):FoundationController {const c=createCore(root,config,options);if(!root.querySelector('[data-loader-label]'))root.innerHTML=renderLoader(c.options);c.sync=()=>{syncHeading(c);q(root,'[data-loader-label]').textContent=c.options.content??'読み込み中…';root.setAttribute('aria-busy',String(!c.options.paused));};c.sync('initial');return c;}
