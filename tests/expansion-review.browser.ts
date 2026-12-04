import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'playwright';
import {createComponentServer} from './component-server.ts';
import {buildCatalog, ROOT} from '../scripts/catalog.ts';
import {getDelivery} from '../src/catalog/delivery.ts';
import {currentParts} from './gallery-counts.ts';
import {lightSelectedContrast} from './light-selected-contrast.ts';
import {paintedTextContrast} from './painted-text-contrast.ts';

// Regressions observed in the visual review: test the real exported components, without gallery styles.
const categories = ['ornaments','loaders','numbers','segments','tabs','uploads','dropdowns','textboxes','contextmenus','tables','pagination','avatars','hints'];
const specs = currentParts().filter(p => p.tags.includes('EXPANSION-50') && categories.includes(p.category));
const directory = path.join(ROOT, '.test-output/expansion-review');
fs.mkdirSync(directory, {recursive:true});
const parts = buildCatalog(ROOT, specs.map(p => p.id), {appearance:false}).parts;
const imports = parts.map((part, i) => {
  const delivery = getDelivery(part, 'js', 'portable');
  for (const file of delivery.files) {
    const target = path.join(directory, part.id, file.name);
    fs.mkdirSync(path.dirname(target), {recursive:true}); fs.writeFileSync(target, file.code);
  }
  return `import {init as init${i}} from './${part.id}/${delivery.entry}'; import './${part.id}/${delivery.stylesheet}';`;
}).join('\n');
fs.writeFileSync(path.join(directory,'entry.js'), imports + `
window.apis = {};
for (const part of [${parts.map((p,i)=>`{id:${JSON.stringify(p.id)},markup:${JSON.stringify(p.markup)},init:init${i}}`).join(',')}]) {
 const section = document.createElement('section'); section.dataset.part = part.id; section.innerHTML = part.markup;
 document.body.append(section); window.apis[part.id] = part.init(section.firstElementChild);
}
window.ready = true;`);
fs.writeFileSync(path.join(directory,'index.html'), '<html><head><meta charset="utf-8"><style>body{margin:0;padding:12px;background:#242b36;color:#eee}body>section[data-part]{width:100%;max-width:420px;box-sizing:border-box;margin:40px 0;padding:8px}*{box-sizing:border-box}</style></head><body><script type="module" src="./entry.js"></script></body></html>');
const server = await createComponentServer('expansion-review');
await server.listen();
const browser = await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const page = await browser.newPage({viewport:{width:320,height:844},reducedMotion:'reduce'});
const contrastFailures:{id:string;text:string|undefined;ratio:number}[]=[];
const errors:string[]=[]; page.on('pageerror',e=>errors.push(e.message));
try {
 // Verify the pixel helper detects a real failure and restores text styles.
 await page.setContent('<style>.probe{position:relative;isolation:isolate;padding:20px 60px;color:#1b2634}.probe::before{content:"";position:absolute;inset:0;z-index:-1;background:#eef6fa}.gradient::before{background:linear-gradient(to right,#274b65 0 40px,#eef6fa 40px)}</style><div class="probe"><span>Readable paper</span></div><div class="probe gradient"><span>Readable gradient</span></div>');
 const probes=page.locator('.probe span'),originalProbeStyles=await probes.evaluateAll(es=>es.map(e=>e.getAttribute('style')));
 assert.ok((await paintedTextContrast(page,probes)).every(r=>r.ratio>4.5));
 assert.deepEqual(await probes.evaluateAll(es=>es.map(e=>e.getAttribute('style'))),originalProbeStyles);
 await probes.evaluateAll(es=>es.forEach(e=>(e as HTMLElement).style.color='#b7c6cc'));
 assert.ok((await paintedTextContrast(page,probes)).every(r=>r.ratio<4.5),'pale text on an actual painted backing must fail');
 console.log('PASS actual-paint contrast detects pale text and restores inline styles');
 await page.goto(server.resolvedUrls!.local[0]+'.test-output/expansion-review/index.html');
 await page.waitForFunction(()=>(window as any).ready);
 for (const part of specs) {
  const host = page.locator(`[data-part="${part.id}"]`), root=host.locator(`.sop-${part.id}`);
  if (part.category === 'segments') {
   const items=root.locator('.sop-choice-item');
   const geometry=()=>items.evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height}}));
   const rects=await geometry();assert.equal(rects.length,3);
   // Sculpted options may wrap instead of squeezing labels into three columns.
   // Preserve equal peers within each row, stable targets and complete text.
   for(const [i,a] of rects.entries()){
    assert.ok(a.x>=0&&a.x+a.w<=320&&a.w>=24&&a.h>=24,part.id+' usable target inside 320px');
    for(const b of rects.slice(i+1)){
     if(Math.abs(a.y-b.y)<1)assert.ok(Math.abs(a.w-b.w)<1,part.id+' equal peers within a row');
     assert.ok(a.x+a.w<=b.x+1||b.x+b.w<=a.x+1||a.y+a.h<=b.y+1||b.y+b.h<=a.y+1,part.id+' nonoverlapping options');
    }
   }
   assert.ok(await items.evaluateAll(es=>es.every(e=>{const r=e.getBoundingClientRect(),input=e.querySelector('input')!.getBoundingClientRect();return input.left<=r.left+1&&input.right>=r.right-1&&input.top<=r.top+1&&input.bottom>=r.bottom-1&&[...e.querySelectorAll('.sop-choice-label,.sop-choice-description')].every(label=>{const b=label.getBoundingClientRect();return label.scrollWidth<=label.clientWidth+1&&b.left>=r.left-1&&b.right<=r.right+1&&b.top>=r.top-1&&b.bottom<=r.bottom+1;});})),part.id+' native hit area and readable labels');
   for(const input of await root.locator('input[type=radio]').all()){
    await input.check();assert.equal(await input.isChecked(),true,part.id+' native selection');
    const selected=await geometry();assert.ok(selected.every((r,i)=>Object.entries(r).every(([k,v])=>Math.abs(v-rects[i][k as keyof typeof r])<1)),part.id+' selection preserves target geometry');
   }
  }
  if (part.category === 'tabs' && part.designType === 'A') {
   const labels=root.locator('.sop-choice-label');
   const original=await labels.allTextContents();
   await labels.evaluateAll(es=>es.forEach(e=>e.textContent='制作プロジェクトの詳細を確認する'));
   const fits=await labels.evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth+1));
   assert.ok(fits,part.id+' full Japanese tab labels remain within their targets');
   await labels.evaluateAll((es,texts)=>es.forEach((e,i)=>e.textContent=texts[i]),original);
  }
  if (part.category === 'uploads') {
   const aligned=await root.evaluate(e=>{
    const icon=e.querySelector('.ff-upload-symbol')!.getBoundingClientRect();
    const label=e.querySelector('.ff-dropzone strong')!.getBoundingClientRect();
    const copy=e.querySelector('.ff-dropzone>span:not(.ff-upload-symbol)')!.getBoundingClientRect();
    const symbol=e.querySelector('.ff-upload-symbol svg')!.getBoundingClientRect();
    const glyphCentered=Math.abs(symbol.x+symbol.width/2-icon.x-icon.width/2)<=2&&Math.abs(symbol.y+symbol.height/2-icon.y-icon.height/2)<=2;
    const stacked=Math.abs(icon.x+icon.width/2-label.x-label.width/2)<2&&icon.bottom<=label.top+1;
    const copyTop=Math.min(label.top,copy.top),copyBottom=Math.max(label.bottom,copy.bottom);
    const beside=(icon.right<=Math.min(label.left,copy.left)+1||icon.left>=Math.max(label.right,copy.right)-1)&&Math.abs(icon.y+icon.height/2-(copyTop+copyBottom)/2)<2;
    return stacked||(beside&&glyphCentered);
   });
   assert.ok(aligned,part.id+' upload icon aligns with the stacked label or centers beside its adjacent copy block');
  }
  if (part.category === 'loaders' && part.designType==='A') {
   const contained=await root.evaluate(e=>{
    const stage=e.querySelector('.ct-loader-stage')!.getBoundingClientRect();
    return [...e.querySelectorAll('.x-composition i')].every(el=>{const r=el.getBoundingClientRect();return r.left>=stage.left-1&&r.right<=stage.right+1&&r.top>=stage.top-1&&r.bottom<=stage.bottom+1});
   });
   assert.ok(contained,part.id+' complete static composition, no clipped elements');
  }
  if (part.category === 'numbers' && part.designType==='A') {
   await root.scrollIntoViewIfNeeded();
   const input=root.locator('[data-number]'),before=await input.boundingBox(),value=Number(await input.inputValue());
   await root.locator('[data-adjust="1"]').click();
   await page.waitForFunction(({id,value})=>document.querySelector<HTMLElement>(`.sop-${id}`)?.style.getPropertyValue('--number-value')===String(value),{id:part.id,value:value+1});
   assert.deepEqual(await input.boundingBox(),before,part.id+' glyph/hit box stable during material response');
   await page.evaluate(id=>(window as any).apis[id].setData(9),part.id);
   await page.waitForFunction(id=>document.querySelector<HTMLElement>(`.sop-${id}`)?.style.getPropertyValue('--number-value')==='9',part.id);
   // Material must use the configured range, including a non-zero/negative minimum.
   await page.evaluate(id=>{
    (window as any).apis[id].updateFoundation({min:-20,max:60});
    (window as any).apis[id].setData(20);
   },part.id);
   await page.waitForFunction(id=>document.querySelector<HTMLElement>(`.sop-${id}`)?.style.getPropertyValue('--number-fraction')==='0.5',part.id);
   assert.equal(await input.inputValue(),'20',part.id+' value remains native');
   await page.evaluate(id=>(window as any).apis[id].updateFoundation({max:140}),part.id);
   await page.waitForFunction(id=>document.querySelector<HTMLElement>(`.sop-${id}`)?.style.getPropertyValue('--number-fraction')==='0.25',part.id);
  }
 }
 console.log('PASS responsive stable segments, aligned upload controls, complete loader geometry and committed number material');
 // Pagination controls must stay under the pointer as ellipses enter/leave the strip.
 for (const width of [320,390,768,1500]) {
  await page.setViewportSize({width,height:844});
  for (const part of specs.filter(p=>p.category==='pagination')) {
   const root=page.locator(`.sop-${part.id}`); await root.scrollIntoViewIfNeeded();
   const positions=await root.evaluate((el,id)=>{
    const states=[];
    for(let n=1;n<=12;n++){
     (window as any).apis[id].setData(n);
     const nav=el.querySelector('[data-pages]')!,base=nav.getBoundingClientRect();
     const controls=['前のページ','次のページ'].map(label=>{
      const box=nav.querySelector(`[aria-label="${label}"]`)!.getBoundingClientRect();
      return {x:box.x-base.x,y:box.y-base.y,width:box.width,height:box.height};
     });
     states.push(controls);
    }
    return states;
   },part.id);
   assert.ok(positions.every(state=>state.every((box,i)=>Object.entries(box).every(([key,value])=>Math.abs(value-(positions[0][i] as any)[key])<1))),`${part.id}: arrows stable at ${width}px`);
   assert.ok(positions[0].every(box=>box.width>=24&&box.height>=24),part.id+' usable arrow targets');
   if(width===320){
    await page.evaluate(id=>(window as any).apis[id].setData(1),part.id);
    await root.locator('[aria-label="次のページ"]').focus();
    await page.keyboard.press('Enter'); await page.keyboard.press('Enter');
    assert.equal(await root.locator('[aria-current=page]').getAttribute('data-page'),'3',part.id+' repeated keyboard activation');
    assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('aria-label')),'次のページ',part.id+' focus survives rerender');
    await page.evaluate(id=>(window as any).apis[id].setData(11),part.id);
    await root.locator('[aria-label="次のページ"]').focus(); await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('aria-current')),'page',part.id+' terminal-page focus stays in navigation');
   }
  }
 }
 await page.setViewportSize({width:320,height:844});
 let currentPagesChecked=0;
 for(const part of specs.filter(p=>p.category==='pagination')){
  const flat=await lightSelectedContrast(page,[part.id]);
  assert.deepEqual(flat.failures,[],part.id+' current page text contrast');
  if(flat.checked){assert.equal(flat.checked,1,part.id+' exactly one current page label');currentPagesChecked++;}
  else{
   // Gradient materials require the actual painted pixels rather than a flat CSS background.
   const root=page.locator(`.sop-${part.id}`);await root.scrollIntoViewIfNeeded();
   const painted=await paintedTextContrast(page,root.locator('[aria-current=page]'));
   assert.equal(painted.length,1,part.id+' visible current page paint');
   assert.ok(painted[0].ratio>=4.5,part.id+' painted current page contrast '+painted[0].ratio);currentPagesChecked++;
  }
 }
 assert.equal(currentPagesChecked,20,'each current page label is checked');

 await page.evaluate(()=>document.documentElement.style.setProperty('--ink','#ffffff'));
 const allPagingText=await lightSelectedContrast(page,specs.filter(p=>p.category==='pagination').map(p=>p.id),'.ff-page-window [data-page],.ff-page-info,.ff-pages>button:not(:disabled)');
 assert.ok(allPagingText.checked>=100,'visible selected and unselected page labels and arrows checked');
 assert.deepEqual(allPagingText.failures,[],'pager text remains readable under the gallery light-ink theme');
 await page.evaluate(()=>document.documentElement.style.removeProperty('--ink'));
 console.log('PASS 20 pagers: fixed arrows across 12 states / 4 widths, repeated keyboard activation and terminal focus');
 await page.emulateMedia({reducedMotion:'no-preference'});
 for(const part of specs.filter(p=>p.category==='avatars'&&p.designType==='B')){
  const root=page.locator(`.sop-${part.id}`);await root.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
  await page.waitForTimeout(250);
  const positions=()=>root.locator('.sg-person').first().evaluate(e=>['.sg-initials','.sg-person-name'].map(sel=>{const r=e.querySelector(sel)!.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}}));
  const before=await positions();await root.locator('.sg-person').first().hover();await page.waitForTimeout(400);
  assert.deepEqual(await positions(),before,part.id+' initials and label remain fixed on hover');
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 const clearRoot=page.locator('.sop-engraved-label-field');await clearRoot.scrollIntoViewIfNeeded();
 await clearRoot.locator('input').first().fill('消去操作の確認');
 const clearContrast=await clearRoot.locator('.sop-field-clear').evaluate(el=>{
  const rgb=(value:string)=>value.match(/[\d.]+/g)!.slice(0,3).map(Number);
  const lum=(c:number[])=>c.map(v=>v/255<=.04045?v/3294.6:((v/255+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
  const a=lum(rgb(getComputedStyle(el).color)),b=lum(rgb(getComputedStyle(el.closest('.sop-field-shell')!).backgroundColor));
  return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
 });
 assert.ok(clearContrast>=3,'engraved-label-field clear icon contrast >= 3:1');
 await clearRoot.locator('.sop-field-clear').click();assert.equal(await clearRoot.locator('input').first().inputValue(),'');
 console.log('PASS fixed B avatar text and visible, functional field clear control');
 const hint=page.locator('.sop-index-card-hint');await hint.scrollIntoViewIfNeeded();
 await hint.locator('[data-hint-trigger]').click();await hint.locator('[data-hint-panel]').waitFor({state:'visible'});
 const headingFits=await hint.locator('.ff-hint-content').evaluate(content=>{
  const clip=content.getBoundingClientRect(),heading=content.querySelector('.ff-hint-heading')!.getBoundingClientRect();
  return heading.top>=clip.top&&heading.left>=clip.left&&heading.bottom<=clip.bottom&&heading.right<=clip.right;
 });
 assert.ok(headingFits,'index-card hint heading stays inside the scrollable content');
 await page.keyboard.press('Escape');
 console.log('PASS index-card hint heading remains fully visible');
 // Text implicated by the audit: composite translucent ancestors before measuring contrast.
 for (const part of specs.filter(p => ['dropdowns','textboxes','contextmenus','tables','segments'].includes(p.category) &&
   (p.category!=='segments' || ['relay-bank-segments','circuit-rail-segments'].includes(p.id)) && (p.designType==='A' || ['contextmenus','tables'].includes(p.category) || ['everyday-select','dense-list-select','warm-form-select'].includes(p.id)))) {
  const root=page.locator(`.sop-${part.id}`); await root.scrollIntoViewIfNeeded();
  if(part.category==='dropdowns') await root.locator('.sop-select-trigger').click();
  if(part.category==='contextmenus') await root.locator('.wb-context-open').click();
  const selector:Record<string,string>={segments:'.sop-choice-item:not([data-selected=true]) .sop-choice-label',dropdowns:'.sop-select-option-copy small,.sop-select-caption',textboxes:'.sop-field-help',contextmenus:'[data-danger=true] .wb-menu-copy strong',tables:'.wb-cell-badge[data-value=review]'};
  const painted=part.category==='contextmenus'||['railcar-select','hex-bolster-select','relay-bank-segments','circuit-rail-segments','inspection-card-context'].includes(part.id);
  const contrasts=painted?await paintedTextContrast(page,root.locator(selector[part.category]),{includeAriaHidden:part.category==='contextmenus'}):await root.locator(selector[part.category]).evaluateAll(es=>{
   const canvas=document.createElement('canvas'); canvas.width=canvas.height=1; const context=canvas.getContext('2d')!;
   const color=(value:string)=>{context.clearRect(0,0,1,1);context.fillStyle=value;context.fillRect(0,0,1,1);return [...context.getImageData(0,0,1,1).data].map((v,i)=>i===3?v/255:v)};
   const mix=(a:number[],b:number[])=>a.slice(0,3).map((v,i)=>v*a[3]+b[i]*(1-a[3])).concat(1);
   const lum=(c:number[])=>c.slice(0,3).map(v=>v/255<=.04045?v/3294.6:((v/255+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
   return es.filter(e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})).map(e=>{
    const layers:number[][]=[];let ancestor:Element|null=e;
    while(ancestor){const c=color(getComputedStyle(ancestor).backgroundColor);layers.push(c);if(c[3]===1)break;ancestor=ancestor.parentElement}
    let background=[255,255,255,1];for(const c of layers.reverse())background=mix(c,background);
    const a=lum(mix(color(getComputedStyle(e).color),background)),b=lum(background);
    return {text:e.textContent?.trim(),ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
   });
  });
  assert.ok(contrasts.length>0,part.id+' expected text is visible');
  contrastFailures.push(...contrasts.filter(c=>c.ratio<4.5).map(c=>({id:part.id,...c})));
  if(part.category==='contextmenus'){
   const action=root.locator('[data-danger=true]'),label=action.locator('.wb-menu-copy strong');
   for(const state of ['hover','focus'] as const){
    if(state==='hover')await action.hover();else await action.focus();
    const samples=await paintedTextContrast(page,label,{includeAriaHidden:true});
    assert.ok(samples.length>0,part.id+' '+state+' danger glyphs must be measured');
    contrastFailures.push(...samples.filter(c=>c.ratio<4.5).map(c=>({id:part.id+' / '+state,...c})));
   }
  }
  if(['dropdowns','contextmenus'].includes(part.category))await page.keyboard.press('Escape');
 }
 console.log((contrastFailures.length?'FAIL':'PASS')+' descriptions, danger actions and Review badges contrast: '+JSON.stringify(contrastFailures));
 // Native lifecycle: visible, out of view, explicit pause, reduced motion, destroy/re-mount.
 await page.emulateMedia({reducedMotion:'no-preference'});
 for (const part of specs.filter(p=>p.category==='ornaments')) {
  const root=page.locator(`.sop-${part.id}`);await root.scrollIntoViewIfNeeded();
  await page.waitForFunction(id=>document.querySelector(`.sop-${id}`)?.getAttribute('data-ambient-running')==='true',part.id);
  const time=await root.evaluate(e=>e.getAnimations({subtree:true})[0]?.currentTime);assert.notEqual(time,undefined);
  await page.evaluate(()=>scrollTo(0,0));
  await page.waitForFunction(id=>document.querySelector(`.sop-${id}`)?.getAttribute('data-ambient-running')==='false',part.id);
  // The observer attribute commits before the browser resolves pending animation pause tasks.
  await page.waitForFunction(id=>document.querySelector(`.sop-${id}`)!.getAnimations({subtree:true}).every(a=>a.playState==='paused'),part.id,{timeout:2000});
  assert.ok(await root.evaluate(e=>e.getAnimations({subtree:true}).every(a=>a.playState==='paused')),part.id+' offscreen animation pauses');
  await root.scrollIntoViewIfNeeded();await page.evaluate(id=>(window as any).apis[id].setPaused(true),part.id);
  await page.waitForFunction(id=>document.querySelector(`.sop-${id}`)?.getAttribute('data-ambient-running')==='false',part.id);
  await page.evaluate(id=>(window as any).apis[id].setPaused(false),part.id);
  await page.waitForFunction(id=>document.querySelector(`.sop-${id}`)?.getAttribute('data-ambient-running')==='true',part.id);
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 for (const part of specs.filter(p=>p.category==='ornaments')) {
  const root=page.locator(`.sop-${part.id}`);
  assert.equal(await root.evaluate(e=>e.getAnimations({subtree:true}).length),0,part.id+' reduced motion');
 }
 await page.evaluate(()=>{for(const api of Object.values((window as any).apis) as any[])api.destroy?.()});
 assert.equal(await page.locator('[data-ambient-running]').count(),0,'destroy restores owned lifecycle attributes');
 assert.equal(await page.locator('[style*="--number-value"]').count(),0,'destroy restores owned number properties');
 assert.equal(await page.locator('[style*="--number-fraction"]').count(),0,'destroy restores normalized material progress');
 assert.deepEqual(errors,[]);
 assert.deepEqual(contrastFailures,[],'All text contrast failures; see contrast-results.json');
 console.log('PASS 20 independent ornament exports: visibility, pause, reduced motion and cleanup');
} finally {fs.writeFileSync(path.join(directory,'contrast-results.json'),JSON.stringify({failures:contrastFailures,errors},null,2)+'\n');await browser.close();await server.close()}
