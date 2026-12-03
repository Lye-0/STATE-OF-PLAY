/** Reflow the real site across layout boundaries, including mobile WebKit mode. */
import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';
import {chromium,webkit,devices,type Page,type Locator} from 'playwright';
import {createGalleryTestServer} from './gallery-server.ts';
import {galleryReady,selectCategory} from './gallery-ready.ts';
const engine=process.env.SOP_BROWSER==='webkit'?'webkit':'chromium';
const output=path.resolve('.test-output/site-responsive/'+engine);fs.mkdirSync(output,{recursive:true});
const server=await createGalleryTestServer('site-responsive-'+engine);await server.listen();
const browser=await(engine==='webkit'?webkit:chromium).launch({headless:true,...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const errors:string[]=[],results:unknown[]=[];
function observe(page:Page){page.setDefaultTimeout(10000);page.on('pageerror',error=>errors.push(error.message));}
async function geometry(page:Page){
 const result=await page.evaluate(()=>{
  const rect=(selector:string)=>document.querySelector(selector)!.getBoundingClientRect().toJSON();
  const range=document.createRange();range.selectNodeContents(document.querySelector('h1')!);
  return{width:innerWidth,scrollWidth:document.documentElement.scrollWidth,scrollX,hero:rect('.hero'),title:rect('.hero-title'),aside:rect('.hero-aside'),toolbar:rect('.collection-toolbar'),jump:rect('.category-jump'),tabs:rect('.category-tabs'),filters:rect('.design-filters'),titleRects:[...range.getClientRects()].map(r=>r.toJSON()),textSizeAdjust:getComputedStyle(document.documentElement).getPropertyValue('-webkit-text-size-adjust')||getComputedStyle(document.documentElement).getPropertyValue('text-size-adjust')};
 });
 assert.ok(result.scrollWidth<=result.width+1,`${engine} ${result.width}: page horizontal overflow`);
 assert.equal(result.scrollX,0,'page must not be horizontally displaced');
 for(const r of result.titleRects)assert.ok(r.left>=-1&&r.right<=result.width+1,`${engine} ${result.width}: heading glyph outside viewport`);
 if(result.width<=900)assert.ok(result.title.bottom<=result.aside.top+1,'intro must follow the heading');
 else assert.ok(result.title.right<=result.aside.left+1,'heading and intro must not overlap');
 assert.ok(Math.abs(result.jump.right-result.toolbar.right)<2,'category chooser must align with the right edge at every width');
 if(result.width<=1050){assert.ok(result.jump.bottom<=result.tabs.top+1,'chooser and tabs need separate rows');assert.ok(result.jump.width<=271,'tablet chooser must stay compact');}
 else {
  assert.ok(result.tabs.right<=result.jump.left+1,'desktop category chooser must follow the tabs on the right');
  assert.ok(Math.abs((result.jump.top+result.jump.bottom)/2-(result.tabs.top+result.tabs.bottom)/2)<2,'desktop chooser and tabs must share a row');
 }
 assert.ok(result.tabs.left>=-1&&result.tabs.right<=result.width+1,'tab viewport stays inside the page');
 assert.ok(result.filters.left>=-1&&result.filters.right<=result.width+1,'style filters stay inside the page');
 assert.equal(await page.locator('.hero-asterisk svg').count(),1,'mark must not depend on emoji fallback');
 assert.equal(await page.locator('.hero-asterisk').innerText(),'');
 // WebKit's Linux port does not expose iOS text autosizing; geometry is the portable contract.
 results.push(result);
 return result;
}
async function inside(child:Locator,parent:Locator,label:string){const a=await child.boundingBox(),b=await parent.boundingBox();assert.ok(a&&b&&a.x>=b.x-1&&a.x+a.width<=b.x+b.width+1&&a.y>=b.y-1&&a.y+a.height<=b.y+b.height+1,label+' '+JSON.stringify({child:a,parent:b}));}
async function popup(page:Page){
 const trigger=page.locator('#category-jump .sop-select-trigger');await trigger.focus();await trigger.press('End');
 assert.equal(await trigger.getAttribute('aria-expanded'),'true');const box=await page.locator('#category-jump .sop-select-popup').boundingBox();assert.ok(box&&box.x>=-1&&box.x+box.width<=page.viewportSize()!.width+1&&box.y>=-1&&box.y+box.height<=page.viewportSize()!.height+1,'category popup stays in viewport');
 await trigger.press('Escape');assert.equal(await trigger.getAttribute('aria-expanded'),'false');
 await page.keyboard.press('Tab');assert.ok(await page.locator('#category-tabs').evaluate(el=>el.contains(document.activeElement)),'keyboard follows chooser then category shortcuts');
 await selectCategory(page,'datepickers');const current=page.locator('#category-tabs [aria-selected=true]');await inside(current,page.locator('#category-tabs'),'far selected category remains visible');await selectCategory(page,'toggles');
}
async function detail(page:Page,label:string){
 await page.locator('.open-part').first().click();await page.locator('#part-details[open]').waitFor();await galleryReady(page);
 const dialog=page.locator('#part-details'),bar=dialog.locator('.editor-bar');await bar.waitFor();
 for(const button of await bar.locator('button').all()){await inside(button,bar,label+' editor button inside its bar');await button.scrollIntoViewIfNeeded();await inside(button,dialog,label+' reachable editor button inside dialog');}
 await inside(dialog.locator('.close-detail'),dialog,label+' close action inside dialog');
 const geometry=await dialog.boundingBox();assert.ok(geometry&&geometry.x>=-1&&geometry.x+geometry.width<=page.viewportSize()!.width+1,'dialog horizontal bounds');
 await page.screenshot({path:path.join(output,label+'-detail.png')});
 for(const tab of ['guide','prompt','code']){await dialog.locator('#tab-'+tab).click();assert.equal(await dialog.locator('#tab-'+tab).getAttribute('aria-selected'),'true');assert.ok(await dialog.locator('#detail-pane').isVisible());}
 await dialog.locator('.close-detail').click();await page.waitForFunction(()=>!document.querySelector('#part-details')?.hasAttribute('open'));
}
try{
 const page=await browser.newPage({viewport:{width:1280,height:1000},reducedMotion:'reduce'});observe(page);
 await page.goto(server.resolvedUrls!.local[0],{timeout:120000});await galleryReady(page);
 for(const width of [320,360,390,430,600,601,760,761,768,820,900,1024,1050,1051,1100,1280,1440,1920,2048,2560]){
  await page.setViewportSize({width,height:1000});await page.evaluate(()=>scrollTo({top:0,left:0,behavior:'instant'}));await geometry(page);await page.screenshot({path:path.join(output,width+'-top.png')});
  if([320,768,1024,1051,1440,2048].includes(width))await popup(page);
  if([320,390,600,768,1024].includes(width))await detail(page,String(width));
  console.log('PASS',engine,width,'heading, chooser, tabs and reflow');
 }
 await page.setViewportSize({width:390,height:1000});
 await page.evaluate(()=>{const h=document.querySelector<HTMLElement>('h1')!;h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*1.5+'px';scrollTo({top:0,left:0,behavior:'instant'});});
 await geometry(page);await page.screenshot({path:path.join(output,'large-text.png')});
 await page.close();
 for(const viewport of [{width:390,height:844},{width:844,height:390}]){
  const context=await browser.newContext({...devices['iPhone 13'],viewport,reducedMotion:'reduce'}),mobile=await context.newPage();observe(mobile);
  await mobile.goto(server.resolvedUrls!.local[0],{timeout:120000});await galleryReady(mobile);await geometry(mobile);await popup(mobile);await detail(mobile,'mobile-'+viewport.width);await context.close();console.log('PASS',engine,'mobile',viewport.width,viewport.height);
 }
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(output,'results.json'),JSON.stringify({engine,results,errors,mobileContexts:2,detailWidths:[320,390,600,768,1024]},null,2));
}finally{await browser.close();await server.close();}
