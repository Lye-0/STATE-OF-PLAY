import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium,webkit,type Page,type Locator} from 'playwright';
import {currentParts} from './gallery-counts.ts';
import {createComponentServer,openComponentFixture} from './component-server.ts';
import {nativeClick,settle} from './native-pointer.ts';
import {paintedTextContrast} from './painted-text-contrast.ts';

// Exercise the authored defaults, including the two glass skins, with real input.
const engine=process.env.SOP_BROWSER??'chromium';
const out=`.test-output/navigation-submenus/${engine}${process.env.NT_TAG?'-'+process.env.NT_TAG:''}`;
fs.mkdirSync(out,{recursive:true});
const records=currentParts().filter(r=>r.category==='navigation'&&(!process.env.NT_IDS||process.env.NT_IDS.split(',').includes(r.id)));
fs.writeFileSync(out+'/index.html','<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;padding:18px;background:#101515;font:14px Arial}#host{max-width:900px}</style><button id="outside">Outside</button><div id="host"></div><script type="module" src="./entry.ts"></script>');
const authoredOptions=records.map(r=>JSON.parse(fs.readFileSync('src/parts/navigation/'+r.id+'/markup.html','utf8').match(/data-wb-config="([^"]+)"/)![1].replaceAll('&quot;','"').replaceAll('&amp;','&')));
const testItems=authoredOptions.map(o=>o.items.some((i:any)=>i.children?.length)?o.items:[...o.items,{id:'more',label:'もっと見る',icon:'more',children:[{id:'recent',label:'最近の更新',description:'最新の変更を確認',icon:'clock'},{id:'preferences',label:'設定',description:'表示とワークスペース',icon:'settings'}]}]);
fs.writeFileSync(out+'/entry.ts',records.map((r,i)=>`import{init as i${i}}from'/src/parts/navigation/${r.id}/vanilla/init.ts';import'/src/parts/navigation/${r.id}/styles.css';`).join('\n')+`const html=${JSON.stringify(records.map(r=>fs.readFileSync('src/parts/navigation/'+r.id+'/markup.html','utf8')))},init=[${records.map((_,i)=>'i'+i)}];window.mount=i=>{window.api?.destroy();document.querySelector('#host').innerHTML=html[i];window.navigated=[];window.api=init[i](document.querySelector('#host').firstElementChild,{items:${JSON.stringify(testItems)}[i],onNavigate:item=>{window.navigated.push(item.id);return false}});};`);
const server=await createComponentServer('navigation-submenus-'+engine);await server.listen();
const browser=await(engine==='webkit'?webkit:chromium).launch({headless:true,...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const passed:any[]=[],errors:string[]=[];
async function open(p:Page){
 const mobile=await p.locator('.wb-nav-mobile-open').isVisible();
 if(mobile&&!await p.locator('.wb-nav-dialog').isVisible())await nativeClick(p,p.locator('.wb-nav-mobile-open'));
 const trigger=p.locator(mobile?'.wb-nav-dialog summary':'.wb-nav-desktop [data-nav-group]').first();
 if(mobile){if(!await trigger.evaluate(e=>(e.parentElement as HTMLDetailsElement).open))await nativeClick(p,trigger);}
 else if(await trigger.getAttribute('aria-expanded')!=='true')await nativeClick(p,trigger);
 await settle(p);
 return{mobile,trigger,links:p.locator(mobile?'.wb-nav-dialog .wb-nav-secondary [data-nav]':'.wb-nav-flyout .wb-nav-secondary [data-nav]')};
}
async function textHit(target:Locator){
 return target.evaluate(e=>{
  const r=e.querySelector('strong')!.getBoundingClientRect();
  const hit=document.elementFromPoint(r.left+Math.min(12,r.width/2),r.top+r.height/2);
  return !!hit&&(e===hit||e.contains(hit));
 });
}
try{
 const p=await browser.newPage({viewport:{width:1040,height:1000},reducedMotion:'no-preference'});
 p.on('pageerror',e=>errors.push(e.message));
 await openComponentFixture(p,server.resolvedUrls!.local[0]+out+'/index.html');
 for(const width of (process.env.NT_WIDTHS??'1040,390').split(',').map(Number)){
  await p.setViewportSize({width,height:1000});
  for(const[i,r]of records.entries()){
   try{
    await p.mouse.move(0,0);await p.evaluate(i=>(window as any).mount(i),i);await settle(p);
    const before=await p.locator('.wb-navigation-frame').boundingBox();
    let {mobile,trigger,links}=await open(p);
    if(mobile&&r.id==='scored-route-navigation'){
     const branch=trigger.locator('..').locator('..');
     const held=await branch.evaluate(async e=>{const a=e.getAnimations().find(a=>(a as CSSAnimation).animationName==='nt-fragment-drift')!;await a.ready;(window as any).branchDrift=a;return Number(a.currentTime);});
     await p.waitForTimeout(70);
     assert.equal(await p.evaluate(()=>(window as any).branchDrift.playState),'paused','the open reading branch holds its authored drift phase');
     assert.equal(await p.evaluate(()=>(window as any).branchDrift.currentTime),held);
     await nativeClick(p,trigger);
     await p.waitForFunction(held=>{const a=(window as any).branchDrift;return a.playState==='running'&&Number(a.currentTime)>held+20;},held);
     await nativeClick(p,trigger);
     assert.ok(await branch.evaluate(e=>e.getAnimations().includes((window as any).branchDrift)),'closing and reopening retains the actual drift timeline');
    }
    const after=await p.locator('.wb-navigation-frame').boundingBox();
    if(!mobile)assert.ok(Math.abs(after!.height-before!.height)<1,r.id+' opening secondary choices must not stretch the primary frame');
    assert.ok(await links.count()>0,r.id+' secondary destinations exist');
    const typography=await links.evaluateAll(es=>es.map(e=>{const s=getComputedStyle(e.querySelector('strong')!);return{size:parseFloat(s.fontSize),weight:Number(s.fontWeight)};}));
    assert.ok(typography.every(t=>t.size>=12&&t.size<=16&&t.weight<=500),r.id+' secondary typography '+JSON.stringify(typography));
    const childIds=await links.evaluateAll(es=>es.map(e=>e.getAttribute('data-nav')!));
    for(const id of childIds){
     ({mobile,trigger,links}=await open(p));
     const link=links.filter({has:p.locator('strong')}).and(p.locator(`[data-nav="${id}"]`));
     await link.evaluate(e=>e.scrollIntoView({block:'nearest',behavior:'instant'}));await settle(p);
     assert.ok(await textHit(link),r.id+' child text receives pointer '+id);
     await nativeClick(p,link);await settle(p);
     assert.equal(await p.evaluate(()=>(window as any).api.getState().active),id,r.id+' child commits '+id);
     assert.ok(await p.evaluate(id=>(window as any).navigated.includes(id),id));
    }
    // The parent keeps the child current indication, but never turns it into a display headline.
    ({mobile,trigger,links}=await open(p));
    const pseudo=await trigger.evaluate(e=>{const s=getComputedStyle(e,'::after');return{content:s.content,size:parseFloat(s.fontSize),weight:Number(s.fontWeight),whiteSpace:s.whiteSpace};});
    if(r.id==='orbital-dock'&&!mobile)assert.equal(pseudo.whiteSpace,'nowrap','the compact orbit caption must not leave its final character on a separate line');
    if(r.id==='receipt-index-navigation'&&mobile){
     const clear=await trigger.evaluate(e=>{const row=e.closest('li')!,r=row.getBoundingClientRect(),sy=r.height/(row as HTMLElement).offsetHeight,style=getComputedStyle(row,'::before'),text=e.firstChild!;const range=document.createRange();range.setStart(text,0);range.setEnd(text,1);const ink=range.getBoundingClientRect();return ink.top>r.top+(parseFloat(style.top)||0)*sy+(parseFloat(style.marginTop)||0)*sy+parseFloat(style.height)*sy+2;});
     assert.ok(clear,'More label must clear the real receipt number');
    }
    if(!mobile&&pseudo.content!=='none'&&pseudo.content!=='normal'&&pseudo.content!=='""')assert.ok(pseudo.size<=16&&pseudo.weight<=500,r.id+' subordinate current caption '+JSON.stringify(pseudo));
    if(['compartment-navigation','pill-navigation'].includes(r.id)){
     const ink=await paintedTextContrast(p,links.locator('strong,small'));
     assert.ok(ink.length>0&&ink.every(t=>t.ratio>=t.minimum),r.id+' selected children actual paint contrast '+JSON.stringify(ink));
    }
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,r.id+' horizontal overflow');
    await p.screenshot({path:out+`/${r.id}-${width}-expanded.png`,fullPage:true});
    if(!mobile){await trigger.focus();await p.keyboard.press('Escape');assert.equal(await trigger.getAttribute('aria-expanded'),'false');assert.ok(await trigger.evaluate(e=>e===document.activeElement));await trigger.press('ArrowDown');assert.ok(await links.first().evaluate(e=>e===document.activeElement));await p.keyboard.press('Escape');}
    else await p.keyboard.press('Escape');
    if(mobile)await nativeClick(p,p.locator('.wb-nav-mobile-open'));
    const primary=p.locator(mobile?'.wb-nav-dialog>nav>.wb-nav-list>li>a[data-nav]':'.wb-nav-desktop>.wb-nav-list>li>a[data-nav]').filter({hasNot:p.locator('[aria-disabled=true]')});
    for(const link of await primary.all()){
     await link.evaluate(e=>e.scrollIntoView({block:'nearest',behavior:'instant'}));await settle(p);
     const hit=await link.evaluate(e=>{const strong=e.querySelector('strong')!,text=strong.firstChild;if(!text)return false;const range=document.createRange();range.setStart(text,0);range.setEnd(text,Math.min(1,text.textContent?.length??0));const r=range.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!hit&&(e===hit||e.contains(hit));});
     assert.ok(hit,r.id+' visible primary ink belongs to its link '+await link.getAttribute('data-nav'));
    }
    await p.screenshot({path:out+`/${r.id}-${width}-current.png`,fullPage:true});
    if(!mobile){
     const marker=p.locator('.wb-nav-marker');
     if(await marker.isVisible()){
      await p.locator('#host').evaluate(e=>{(e as HTMLElement).style.scale='.8';(e as HTMLElement).style.transformOrigin='top left';});
      await p.evaluate(()=>(window as any).api.update({active:'projects'}));await settle(p);
      await p.waitForFunction(()=>{const m=document.querySelector('.wb-nav-marker')!.getBoundingClientRect(),a=document.querySelector('.wb-nav-desktop [aria-current=page]')!.getBoundingClientRect();return Math.max(Math.abs(m.x-a.x),Math.abs(m.y-a.y),Math.abs(m.width-a.width),Math.abs(m.height-a.height))<2;},undefined,{timeout:2000});
      const error=await marker.evaluate(e=>{const m=e.getBoundingClientRect(),a=document.querySelector('.wb-nav-desktop [aria-current=page]')!.getBoundingClientRect();return Math.max(Math.abs(m.x-a.x),Math.abs(m.y-a.y),Math.abs(m.width-a.width),Math.abs(m.height-a.height));});
      assert.ok(error<2,r.id+' scaled marker must coincide with its real hit surface: '+error);
      if(r.id==='pill-navigation'){
       await p.evaluate(()=>(window as any).api.update({active:'recent'}));await settle(p);
       const ink=await paintedTextContrast(p,p.locator('[data-nav-group=more]>span'));
       assert.ok(ink.length>0&&ink.every(t=>t.ratio>=t.minimum),'selected group ink stays readable on the mint pill '+JSON.stringify(ink));
      }
      await p.locator('#host').evaluate(e=>(e as HTMLElement).style.removeProperty('scale'));
     }
    }
    // Real ink, including a decorative number on Route Cadence, belongs to a real hit surface.
    if(r.id==='receipt-index-navigation'){
     if(mobile&&!await p.locator('.wb-nav-dialog').isVisible())await nativeClick(p,p.locator('.wb-nav-mobile-open'));
     const row=p.locator(mobile?'.wb-nav-dialog>nav>.wb-nav-list>li':'.wb-nav-desktop>.wb-nav-list>li').first();
     await row.evaluate(e=>e.scrollIntoView({block:'nearest',behavior:'instant'}));await settle(p);
     const point=await row.evaluate(e=>{const r=e.getBoundingClientRect();return{x:r.left+24,y:r.top+24};});
     await p.mouse.click(point.x,point.y);await settle(p);
     assert.equal(await p.evaluate(()=>(window as any).api.getState().active),'overview','receipt number is inside the actual Overview link');
    }
    passed.push({id:r.id,width,mobile,items:authoredOptions[i].items.some((item:any)=>item.children?.length)?'authored defaults':'authored leaves plus supplied submenu',childIds,typography,pseudo});console.log('PASS',width,r.id);
   }catch(e){await p.screenshot({path:out+`/${r.id}-${width}-failure.png`,fullPage:true});throw e;}
   finally{fs.writeFileSync(out+'/results.json',JSON.stringify({passed,errors},null,2));}
  }
 }
 assert.deepEqual(errors,[]);console.log('PASS',passed.length,'authored submenu typography, frame budget, native hit, selection and keyboard cases');
}finally{await browser.close();await server.close();}
