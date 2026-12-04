import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import {lightSelectedContrast} from './light-selected-contrast.ts';
import {paintedTextContrast} from './painted-text-contrast.ts';
import {nativeClick} from './native-pointer.ts';
import {galleryReady} from './gallery-ready.ts';

const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const passed:string[]=[];
try {
 const page=await browser.newPage({viewport:{width:800,height:700},reducedMotion:'no-preference'});
 const cases=[
  {id:'opaque',css:'background:#253b4b;color:white',pass:true},
  {id:'alpha-foreground',css:'background:white;color:rgba(0,0,0,.25)',pass:false},
  {id:'flat-failure',css:'background:#f4f5f6;color:white',pass:false},
  {id:'spine-index-pages',css:'background:linear-gradient(90deg,#253b4b,#1a2b3a);color:white',pass:true},
  {id:'hidden-pseudo',css:'background:#f4f5f6;color:white',pseudo:'display:none;background:#253b4b',pass:false},
  {id:'pseudo',css:'background:#f4f5f6;color:white',pseudo:'background:#253b4b',pass:true},
  {id:'partial-pseudo',css:'background:#f4f5f6;color:white',pseudo:'background:#253b4b;width:20px',pass:false},
  {id:'pale-gradient',css:'background:linear-gradient(90deg,#edf4fa,#fff);color:white',pass:false},
  {id:'translucent',css:'background:rgba(255,255,255,.8);color:white',pass:false},
  {id:'current-color',css:'background:#f4f5f6;color:#253b4b;-webkit-text-fill-color:white',pseudo:'background:currentColor',pass:true},
 ];
 for(const sample of cases){
  await page.setContent(`<style>body{margin:0;background:#fff}.probe{position:relative;isolation:isolate;margin:30px;padding:20px 60px;font:16px Arial;${sample.css}}.probe::before{content:"";position:absolute;inset:0;z-index:-1;${sample.pseudo??'display:none'}}</style><section data-part="${sample.id}"><div class="probe" aria-current="page">Actual readable text</div></section>`);
  const style=await page.locator('.probe').getAttribute('style');
  const result=await lightSelectedContrast(page,[sample.id]);
  assert.equal(result.checked,1,sample.id+' must measure the label, not skip its gradient');
  assert.equal(result.failures.length===0,sample.pass,sample.id+' actual backing');
  assert.equal(await page.locator('.probe').getAttribute('style'),style,'restore exact inline attributes');
  passed.push(sample.id);console.log('PASS contrast',sample.id);
 }
 // Accessible names can accompany individually animated, aria-hidden glyphs.
 await page.setContent('<button aria-label="Delete" style="color:#111;background:linear-gradient(90deg,#fff,#eee);padding:20px"><strong><span aria-hidden="true" style="color:#a3273d">Delete</span></strong></button>');
 const glyphs=page.locator('strong');
 await assert.rejects(()=>paintedTextContrast(page,glyphs),/no measurable text/);
 const readable=await paintedTextContrast(page,glyphs,{includeAriaHidden:true});assert.equal(readable.length,1);assert.ok(readable[0].ratio>=4.5);passed.push('actual animated glyph color on gradient');
 await page.locator('span').evaluate(e=>(e as HTMLElement).style.color='#eee');
 assert.ok((await paintedTextContrast(page,glyphs,{includeAriaHidden:true}))[0].ratio<4.5,'aria-hidden visual glyphs must not evade contrast failures');passed.push('pale animated glyph rejected');
 // Inactive controls are exempt from text contrast; enabled labels are not.
 await page.setContent('<section data-part="inactive"><button disabled aria-current="page" style="opacity:.45;color:white;background:white">Inactive page</button></section>');
 assert.deepEqual(await lightSelectedContrast(page,['inactive']),{checked:0,failures:[]});passed.push('inactive control exemption');
 await page.locator('button').evaluate(e=>{(e as HTMLButtonElement).disabled=false;e.style.opacity='1'});
 assert.equal((await lightSelectedContrast(page,['inactive'])).failures.length,1,'enabling the same control must restore contrast checks');passed.push('enabled contrast restored');
 await page.setContent('<div style="font:30px Arial;color:#888;background:#fff">Large actual text</div>');
 const large=await paintedTextContrast(page,page.locator('div'));assert.equal(large[0].minimum,3);assert.ok(large[0].ratio>=3&&large[0].ratio<4.5);passed.push('large-text threshold');
 await page.setContent(`<style>button{width:130px;height:48px;margin:40px;animation:drift 1s ease-in-out infinite alternate} @keyframes drift{to{translate:5px 2px}} button:hover{scale:1.02}</style><button>Moving target</button><script>window.events=[];document.querySelector('button').addEventListener('click',e=>window.events.push(e.isTrusted))</script>`);
 await nativeClick(page,page.locator('button'));
 assert.deepEqual(await page.evaluate(()=>(window as any).events),[true]);
 assert.ok(await page.locator('button').evaluate(e=>e.getAnimations().some(a=>a.playState==='running'&&a.effect?.getComputedTiming().iterations===Infinity)),'idle animation must keep running');
 passed.push('trusted pointer with live idle animation');
 await page.locator('button').evaluate(e=>(e as HTMLButtonElement).disabled=true);
 await assert.rejects(()=>nativeClick(page,page.locator('button')),/enabled/);passed.push('disabled target rejected');
 await page.locator('button').evaluate(e=>(e as HTMLButtonElement).disabled=false);
 await page.evaluate(()=>{const cover=document.createElement('div');cover.id='cover';cover.style.cssText='position:fixed;inset:0;z-index:9999';document.body.append(cover)});
 await assert.rejects(()=>nativeClick(page,page.locator('button')),/unobscured/);assert.deepEqual(await page.evaluate(()=>(window as any).events),[true]);passed.push('covered target rejected');
 await page.setContent('<style>body{height:80px;overflow:hidden}dialog{padding:40px}</style><dialog><button>Modal target</button></dialog><script>window.clicked=false;document.querySelector("button").onclick=e=>window.clicked=e.isTrusted;document.querySelector("dialog").showModal()</script>');
 await nativeClick(page,page.locator('button'));assert.equal(await page.evaluate(()=>(window as any).clicked),true);passed.push('native top-layer target');
 await page.setContent('<style>html{scroll-behavior:smooth}button{margin-top:1400px;width:180px;height:48px}</style><button>Below viewport</button><script>window.clicked=false;document.querySelector("button").onclick=e=>window.clicked=e.isTrusted</script>');
 await nativeClick(page,page.locator('button'));assert.equal(await page.evaluate(()=>(window as any).clicked),true);passed.push('target below a smooth-scrolling viewport');
 await page.setContent('<style>.clip{overflow:hidden;width:50px;height:30px}dialog{width:300px;padding:30px}</style><div class="clip"><dialog><button>Escaped clipping</button></dialog></div><script>window.clicked=false;document.querySelector("button").onclick=e=>window.clicked=e.isTrusted;document.querySelector("dialog").showModal()</script>');
 await nativeClick(page,page.locator('button'));assert.equal(await page.evaluate(()=>(window as any).clicked),true);passed.push('modal target escapes narrow clipping ancestor');
 console.log('PASS native pointer: moving, disabled, covered and modal targets');
 await page.setContent(`<iframe style="display:none" srcdoc='<div id="part-grid" aria-busy="true"></div>'></iframe>`);
 const frame=page.frames().find(f=>f!==page.mainFrame())!;
 await frame.locator('#part-grid').waitFor({state:'attached'});
 page.setDefaultTimeout(1500);
 const readiness=galleryReady(frame);
 await frame.evaluate(()=>setTimeout(()=>document.querySelector("#part-grid")!.setAttribute("aria-busy","false"),80));
 await readiness;
 assert.equal(await frame.locator('#part-grid').getAttribute('aria-busy'),'false');
 passed.push('gallery readiness without animation frames');console.log('PASS gallery readiness without animation frames');
 fs.mkdirSync('.test-output/ci-fix',{recursive:true});fs.writeFileSync('.test-output/ci-fix/browser-helpers.json',JSON.stringify({passed},null,2)+'\n');
}finally{await browser.close()}
