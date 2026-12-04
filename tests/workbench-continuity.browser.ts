import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
import {createComponentServer,openComponentFixture} from './component-server.ts';
import {nativeClick,settle} from './native-pointer.ts';
import {currentParts} from './gallery-counts.ts';

// Regressions reported in actual hover/click videos: reflowed labels, snapping
// group poses, and menus remounted on every checked/busy update.
const ids=['sill-dock-navigation','cantoned-navigation','compartment-navigation','folded-index-navigation','folio-column-navigation','deck-command','pressboard-command','observatory-command','caption-command','spectrum-command','stepped-list-command','hinge-context','folding-dossier-context','hanger-action-context','slipcase-context','orbit-context','column-bay-table','row-marker-table','margin-ledger-table','ledger-spine-table','contour-navigation','ledger-index-navigation','letterhead-navigation','scored-route-navigation','split-gate-nav','ceramic-dock-navigation','typecase-command','folio-table','caption-register-table','blueprint-dock-navigation','caption-rail-navigation','stitched-map-navigation'];
const records=(process.env.SOP_CONTINUITY_ALL||process.env.SOP_CONTINUITY_IDS?currentParts().filter(r=>['commands','contextmenus','navigation','tables'].includes(r.category)&&!r.id.startsWith('lgc-')):ids.map(id=>currentParts().find(r=>r.id===id)!)).filter(r=>!process.env.SOP_CONTINUITY_IDS||process.env.SOP_CONTINUITY_IDS.split(',').includes(r.id));
if(!records.length)throw new Error('No continuity parts match the requested scope');
const engine=process.env.SOP_BROWSER==='webkit'?'webkit':'chromium',out='.test-output/workbench-continuity-'+(process.env.SOP_CONTINUITY_ALL?'full-':'')+engine+(process.env.SOP_CONTINUITY_TAG?'-'+process.env.SOP_CONTINUITY_TAG:'');fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(out+'/index.html','<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;padding:16px;background:#111719;color:white;font:14px Arial}#host{max-width:900px}#following{height:20px}</style><div id="host"></div><div id="following">Following content</div><script type="module" src="./entry.ts"></script>');
fs.writeFileSync(out+'/entry.ts',records.map((r,i)=>`import{init as i${i}}from'/src/parts/${r.category}/${r.id}/vanilla/init.ts';import'/src/parts/${r.category}/${r.id}/styles.css';`).join('\n')+`const html=${JSON.stringify(records.map(r=>fs.readFileSync('src/parts/'+r.category+'/'+r.id+'/markup.html','utf8')))},init=[${records.map((_,i)=>'i'+i)}];window.mount=i=>{window.api?.destroy();document.querySelector('#host').innerHTML=html[i];window.api=init[i](document.querySelector('#host').firstElementChild,{onExecute:()=>false,onAction:()=>false,onNavigate:()=>false});};`);
const server=await createComponentServer('workbench-continuity-'+engine);await server.listen();const browser=await(engine==='webkit'?webkit:chromium).launch({headless:true,...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const results:object[]=[],errors:string[]=[],failures:object[]=[];
try{
 const recording=Date.now();const p=await browser.newPage({viewport:{width:1040,height:1100},reducedMotion:'no-preference',...(process.env.SOP_CONTINUITY_ALL?{recordVideo:{dir:out+'/video',size:{width:720,height:1100}}}:{})});p.on('pageerror',e=>errors.push(e.message));await openComponentFixture(p,server.resolvedUrls!.local[0]+out+'/index.html');
 for(const width of (process.env.SOP_CONTINUITY_ALL?[720,320]:[1040,390])){await p.setViewportSize({width,height:1100});for(const[i,r]of records.entries()){
  const start=(Date.now()-recording)/1000;try{await p.mouse.move(0,0);await p.evaluate(i=>(window as any).mount(i),i);
  if(r.category==='navigation'&&await p.locator('.wb-nav-mobile-open').isVisible())await p.evaluate(()=>(window as any).api.update({open:true}));
  else if(['commands','contextmenus'].includes(r.category))await p.evaluate(()=>(window as any).api.open());
  await settle(p);
  if(r.id==='spectrum-command'){
   const contained=await p.locator('.wb-command-list').evaluate(e=>{const list=e.getBoundingClientRect(),dialog=e.closest('dialog')!.getBoundingClientRect(),entry=document.querySelector('.wb-command-entry')!.getBoundingClientRect();return list.top>=entry.bottom-1&&list.bottom<=dialog.bottom+1&&list.top>=0&&list.bottom<=innerHeight;});
   assert.equal(contained,true,'Spectrum candidates have their own visible row below the search field');
  }
  const selector=r.category==='navigation'?'.wb-nav-desktop>.wb-nav-list>li,.wb-nav-dialog[open]>nav>.wb-nav-list>li':r.category==='commands'?'[data-command]':r.category==='contextmenus'?'[data-menu-action]':'tbody tr[data-row]';
  const measure=()=>p.locator(selector).evaluateAll(es=>es.filter(e=>e.getClientRects().length&&e.checkVisibility()).map(e=>{const node=e as HTMLElement;return{width:node.offsetWidth,height:node.offsetHeight,font:getComputedStyle(e.querySelector('strong,.wb-cell-text')??e).fontSize};}));
  if(process.env.SOP_CONTINUITY_ALL)await p.screenshot({path:out+'/'+r.id+'-'+width+'.png',fullPage:true});const before=await measure();const compare=(now:Awaited<ReturnType<typeof measure>>,message:string)=>{assert.equal(now.length,before.length,message);for(let n=0;n<now.length;n++){assert.ok(Math.abs(now[n].width-before[n].width)<=1&&Math.abs(now[n].height-before[n].height)<=1,message+' '+JSON.stringify({before:before[n],now:now[n]}));assert.equal(now[n].font,before[n].font,message+' typography');}};
  const control=p.locator(r.category==='navigation'?'.wb-nav-desktop [data-nav=projects],.wb-nav-dialog[open] [data-nav=projects]':r.category==='commands'?'[data-command]:not([aria-disabled=true])':r.category==='contextmenus'?'[data-menu-action]:not([aria-disabled=true])':'tbody [data-row-check]').filter({visible:true}).nth(r.category==='navigation'?0:1);
  const box=(await control.boundingBox())!;await p.mouse.move(box.x+box.width/2,box.y+box.height/2);
  // Inspect intermediate frames, not only the eventual resting screenshot.
  for(let frame=0;frame<12;frame++){compare(await measure(),r.id+' hover changes reading geometry frame '+frame);await p.waitForTimeout(20);if(process.env.SOP_CONTINUITY_ALL&&[0,3,7,11].includes(frame))await p.screenshot({path:out+'/'+r.id+'-'+width+'-frame'+frame+'.png'});}
  if(r.category==='navigation'){
   const transfers=await p.locator('.sop-wb').evaluate(e=>getComputedStyle(e).getPropertyValue('--nt-navigation-reflow').trim()==='1');
   const outer=p.locator('.wb-nav-dialog[open],.wb-nav-desktop').filter({visible:true}).first(),budget=await outer.boundingBox();
   await nativeClick(p,control);
   for(let frame=0;frame<12;frame++){
    const now=await measure();
    if(transfers){
     // An authored reading bay may move/reallocate internally. Protect the
     // surrounding page and glyph size, rather than banning creative motion.
     const box=await outer.boundingBox();assert.ok(box&&budget&&Math.abs(box.width-budget.width)<=1&&Math.abs(box.height-budget.height)<=1,r.id+' selection moves the outer page');
     assert.deepEqual(now.map(x=>x.font),before.map(x=>x.font),r.id+' scales the reading glyphs');
    }else compare(now,r.id+' selection changes reading geometry frame '+frame);
    await p.waitForTimeout(20);
   }
  }
  if(r.category==='commands'){
   const id=await control.getAttribute('data-command');await nativeClick(p,control);
   await p.waitForFunction(id=>{const state=(window as any).api.getState();return state.lastCommand===id||state.path.length>0;},id);
   await p.waitForTimeout(240);
  }
  if(r.category==='tables'){
   await nativeClick(p,control);assert.ok(await p.evaluate(()=>(window as any).api.getState().selected.length),'actual row selection commits');
   await p.waitForTimeout(240);
   if(process.env.SOP_CONTINUITY_ALL)await p.screenshot({path:out+'/'+r.id+'-'+width+'-selected.png',fullPage:true});
  }
  if(r.category==='contextmenus'){
   const check=p.locator('[role=menuitemcheckbox]').first();await check.evaluate(e=>(window as any).retained=e);await nativeClick(p,check);
   assert.equal(await check.evaluate(e=>e===(window as any).retained),true,r.id+' retains the checked control and its animation timeline');
   assert.equal(await check.evaluate(e=>e===document.activeElement),true,r.id+' retains real focus');
   assert.equal(await p.locator('.wb-scene-active').count(),0,r.id+' has no meaningless dashed selection connector');
  }
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);assert.equal(overflow,false,r.id+' page overflow');
  results.push({id:r.id,width,intermediateFrames:r.category==='navigation'?24:12,start,end:(Date.now()-recording)/1000});console.log('PASS continuity',engine,width,r.id);}catch(error){failures.push({id:r.id,width,message:String(error)});console.log('FAIL continuity',r.id,width,String(error));}fs.writeFileSync(out+'/results.json',JSON.stringify({engine,results,errors,failures},null,2));
 }}
 assert.deepEqual(errors,[]);assert.deepEqual(failures,[],'All actual continuity regressions are listed in results.json');
}finally{await browser.close();await server.close();}
