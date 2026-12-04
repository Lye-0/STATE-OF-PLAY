import {galleryCount,libraryCount} from './gallery-counts.ts';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {ROOT,buildCatalog} from './historical-catalog.ts';
import {offlineFiles} from './offline-fixture.ts';
import {galleryReady,selectCategory} from './gallery-ready.ts';

const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH??'playwright') as typeof import('playwright');
const data=buildCatalog(),files=offlineFiles(data),output=path.join(ROOT,'.test-output/ornaments');
fs.mkdirSync(output,{recursive:true});
const errors:string[]=[],passed:string[]=[];
const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
async function check(name:string,run:()=>Promise<void>){await run();passed.push(name);console.log('PASS '+name);}
try{
 const page=await browser.newPage({viewport:{width:1440,height:1040}});
 page.on('pageerror',error=>errors.push(error.message));
 await page.setContent(files.get('/index.html')!.replace(/<script[^>]*>[\s\S]*?<\/script>/g,'').replace(/<link[^>]*>/g,''));
 await page.addStyleTag({content:files.get('/test-styles.css')!});
 for(const vendor of ['prism','jszip'])await page.addScriptTag({content:fs.readFileSync(path.join(ROOT,'public/vendor/'+vendor+'.js'),'utf8')});
 await page.addScriptTag({content:files.get('/test-app.js')!});
 await galleryReady(page);
 await check('ornament category shows every retained fixture design with matching A/B counts',async()=>{
  await selectCategory(page,'ornaments');await galleryReady(page,true);
  assert.equal(await page.locator('#category-jump [data-value="ornaments"]').count(),1);
  assert.equal(await page.locator('#part-grid [data-part]').count(),await galleryCount(page,data.parts));
  assert.equal(await page.locator('#library-total').innerText(),String(libraryCount(data.parts)));
  assert.equal(await page.locator('#library-collections').innerText(),'37');
  for(const filter of ['A','B','all']){await page.locator(`[data-design-filter="${filter}"]`).click();await galleryReady(page,true);assert.equal(await page.locator('#part-grid [data-part]').count(),await galleryCount(page,data.parts));}
 });
 await check('all ornaments render as decorative objects and support paused/reduced motion',async()=>{
  for(const part of data.parts.filter(part=>part.category==='ornaments')){
   const card=page.locator(`[data-part="${part.id}"]`),root=card.locator('.sop-ornament');
   assert.equal(await root.count(),1,part.id);
   assert.equal(await root.getAttribute('data-paused'),'false',part.id);
   assert.equal(await root.locator('.or-stage').getAttribute('aria-hidden'),'true',part.id);
  }
  const burst=page.locator('[data-part="asterism-burst"] .sop-ornament');
  await burst.evaluate(element=>element.setAttribute('data-paused','true'));
  assert.equal(await burst.locator('.ob-burst').evaluate(element=>getComputedStyle(element).animationPlayState),'paused');
  await burst.evaluate(element=>element.setAttribute('data-paused','false'));
  for(const part of data.parts.filter(part=>part.category==='ornaments'&&part.version==='4.14.0')){
   const root=page.locator(`[data-part="${part.id}"] .sop-ornament`),stage=root.locator('.or-stage');
   await root.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
   const before=await stage.evaluate(element=>getComputedStyle(element).transform);
   await root.hover();await page.waitForTimeout(750);
   assert.notEqual(await stage.evaluate(element=>getComputedStyle(element).transform),before,part.id+' hover motion');
   await root.evaluate(element=>element.setAttribute('data-paused','true'));
   assert.equal(await stage.evaluate(element=>getComputedStyle(element).transitionDuration),'0s',part.id+' paused stage');
   await root.evaluate(element=>element.setAttribute('data-paused','false'));
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const part of data.parts.filter(part=>part.category==='ornaments')){
   const active=await page.locator(`[data-part="${part.id}"] .sop-ornament`).evaluate(element=>[...element.querySelectorAll('.or-stage, .or-stage *')].filter(node=>getComputedStyle(node).animationName!=='none').length);
   assert.equal(active,0,part.id+' reduced motion');
   if(part.version==='4.14.0')assert.equal(await page.locator(`[data-part="${part.id}"] .or-stage`).evaluate(element=>getComputedStyle(element).transitionDuration),'0s',part.id+' reduced stage');
  }
  await page.emulateMedia({reducedMotion:'no-preference'});
 });
 await check('two orbiting ornaments keep their phase and duration when hover begins',async()=>{
  for(const [id,selectors]of [
   ['signal-orbit',['.s1','.s2','.s3']],
   ['tide-knot',['.l1','.l2','.l3']]
  ] as const){
   const root=page.locator(`[data-part="${id}"] .sop-ornament`);
   await root.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
   await page.waitForFunction(({id,selectors})=>selectors.every(selector=>
    document.querySelector(`[data-part="${id}"] .sop-ornament`)?.querySelector(selector)?.getAnimations().some(animation=>animation instanceof CSSAnimation&&animation.playState==='running'&&animation.startTime!==null)
   ),{id,selectors:[...selectors]});
   const before=await root.evaluate((element,classes)=>classes.map(selector=>{
    const animation=element.querySelector(selector)?.getAnimations().find(item=>item instanceof CSSAnimation);
    return {duration:animation?.effect?.getComputedTiming().duration,time:Number(animation?.currentTime),start:animation?.startTime,timeline:Number(document.timeline.currentTime)};
   }),selectors);
   await root.hover();await page.waitForTimeout(120);
   const after=await root.evaluate((element,classes)=>classes.map(selector=>{
    const animation=element.querySelector(selector)?.getAnimations().find(item=>item instanceof CSSAnimation);
    return {duration:animation?.effect?.getComputedTiming().duration,time:Number(animation?.currentTime),start:animation?.startTime,timeline:Number(document.timeline.currentTime)};
   }),selectors);
   for(let i=0;i<selectors.length;i++){
    assert.equal(after[i].duration,before[i].duration,`${id} ${selectors[i]} duration`);
    assert.equal(after[i].start,before[i].start,`${id} ${selectors[i]} animation was restarted by hover`);
    const elapsed=after[i].timeline-before[i].timeline,advanced=after[i].time-before[i].time;
    assert.ok(advanced>0&&Math.abs(advanced-elapsed)<50,`${id} ${selectors[i]} phase advanced ${advanced}ms over ${elapsed}ms`);
   }
   await root.evaluate(element=>element.setAttribute('data-paused','true'));
   await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
   assert.equal(await root.locator(selectors[0]).evaluate(element=>getComputedStyle(element).animationPlayState),'paused',`${id} computed pause`);
   const frozen=await root.locator(selectors[0]).evaluate(element=>Number(element.getAnimations().find(item=>item instanceof CSSAnimation)?.currentTime));
   await page.waitForTimeout(120);
   const still=await root.locator(selectors[0]).evaluate(element=>Number(element.getAnimations().find(item=>item instanceof CSSAnimation)?.currentTime));
   assert.ok(Math.abs(still-frozen)<2,`${id} paused phase ${frozen} → ${still}`);
   await root.evaluate(element=>element.setAttribute('data-paused','false'));
  }
 });
 await check('Hero Asterisk matches the site mark and rotates only when motion is allowed',async()=>{
  const root=page.locator('[data-part="hero-asterisk"] .sop-ornament'),mark=root.locator('.hero-asterisk-mark');
  const site=page.locator('.hero-asterisk');
  assert.equal(await mark.locator('svg').count(),1);
  assert.equal(await mark.locator('svg path').getAttribute('d'),await site.locator('svg path').getAttribute('d'));
  assert.equal(await mark.textContent(),'');
  const siteStyle=await site.evaluate(element=>{const s=getComputedStyle(element);return {fontSize:s.fontSize,color:s.color,duration:s.transitionDuration}});
  const partStyle=await mark.evaluate(element=>{const s=getComputedStyle(element);return {fontSize:s.fontSize,color:s.color,duration:s.transitionDuration}});
  assert.deepEqual(partStyle,siteStyle);
  await root.scrollIntoViewIfNeeded();await page.mouse.move(0,0);
  await root.evaluate(element=>element.setAttribute('data-paused','true'));
  await root.hover();
  assert.equal(await mark.evaluate(element=>getComputedStyle(element).transform),'none');
  assert.equal(await mark.evaluate(element=>getComputedStyle(element).transitionDuration),'0s');
  await page.mouse.move(0,0);await root.evaluate(element=>element.setAttribute('data-paused','false'));
  await root.hover();await page.waitForTimeout(1500);
  const rotation=await mark.evaluate(element=>new DOMMatrixReadOnly(getComputedStyle(element).transform).a);
  assert.ok(rotation<-.98,`Hero Asterisk should rotate 180°, got ${rotation}`);
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await mark.evaluate(element=>getComputedStyle(element).transform),'none');
  assert.equal(await mark.evaluate(element=>getComputedStyle(element).transitionDuration),'0s');
  await page.emulateMedia({reducedMotion:'no-preference'});
 });
 await check('detail inspector presents ornament category, source and AI prompt for A and B designs',async()=>{
  for(const id of ['asterism-burst','magnetic-rift','hero-asterisk','quiet-divider']){
   await page.locator(`[data-open="${id}"]`).click();await galleryReady(page,true);
   const details=page.locator('#part-details');
   assert.ok(await details.isVisible());
   assert.ok(await details.locator('.ornament-preview .sop-ornament').isVisible());
   assert.equal(await details.locator('#detail-state').innerText(),'AMBIENT');
   assert.match(await details.locator('.detail-breadcrumb').innerText(),/ORNAMENTS/);
   assert.match(await details.locator('.surface-note').innerText(),/意味を持たない装飾/);
   assert.match(await details.locator('.part-facts').innerText(),/Ornament \/ 装飾/);
   await details.locator('[data-detail-tab="prompt"]').click();
   assert.match(await details.locator('#prompt-text').inputValue(),/data-paused/);
   if(id==='asterism-burst')await details.locator('.ornament-preview').screenshot({path:path.join(output,'asterism-detail.png')});
   await details.locator('.close-detail').click();
  }
 });
 await check('narrow ornament cards keep the page within the viewport',async()=>{
  await page.setViewportSize({width:320,height:900});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await page.locator('[data-part="asterism-burst"]').screenshot({path:path.join(output,'asterism-mobile.png')});
 });
 assert.deepEqual(errors,[]);
 console.log(`ORNAMENTS gallery ${passed.length} checks passed`);
}finally{fs.writeFileSync(path.join(output,'results.json'),JSON.stringify({passed,errors},null,2)+'\n');await browser.close();}
