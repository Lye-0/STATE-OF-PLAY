/** Observe real entry frames; transient native scrollbars must not be the entry effect. */
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
import {currentParts} from './gallery-counts.ts';
import {createComponentServer,openComponentFixture} from './component-server.ts';
import {nativeClick} from './native-pointer.ts';
const records=currentParts().filter(r=>['commands','contextmenus'].includes(r.category)&&!r.id.startsWith('lgc-'));
const engine=process.env.SOP_BROWSER??'chromium',out='.test-output/overlay-arrival-'+engine;fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(out+'/index.html','<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;padding:18px;background:#101515;color:#ddd}#host{max-width:900px}</style><div id="host"></div><script type="module" src="./entry.ts"></script>');
fs.writeFileSync(out+'/entry.ts',records.map((r,i)=>`import{init as i${i}}from'/src/parts/${r.category}/${r.id}/vanilla/init.ts';import'/src/parts/${r.category}/${r.id}/styles.css';`).join('\n')+`const html=${JSON.stringify(records.map(r=>fs.readFileSync('src/parts/'+r.category+'/'+r.id+'/markup.html','utf8')))},init=[${records.map((_,i)=>'i'+i)}];window.mount=i=>{window.api?.destroy();document.querySelector('#host').innerHTML=html[i];window.api=init[i](document.querySelector('#host').firstElementChild,{onExecute:()=>false,onAction:()=>false});};`);
const server=await createComponentServer('overlay-arrival-'+engine);await server.listen();const browser=await(engine==='webkit'?webkit:chromium).launch({headless:true,...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});const results:object[]=[],errors:string[]=[],failures:object[]=[];
try{const p=await browser.newPage({viewport:{width:1040,height:1000},reducedMotion:'no-preference'});p.on('pageerror',e=>errors.push(e.message));await openComponentFixture(p,server.resolvedUrls!.local[0]+out+'/index.html');
for(const width of [1040,390]){await p.setViewportSize({width,height:1000});for(const[index,r]of records.entries()){if(process.env.SOP_ARRIVAL_IDS&&!process.env.SOP_ARRIVAL_IDS.split(',').includes(r.id))continue;try{
 await p.mouse.move(0,0);
 const frames=await p.evaluate(async index=>{
  (window as any).mount(index);(window as any).api.open();const frames:{ms:number;bars:{id:string;x:boolean;y:boolean}[]}[]=[],start=performance.now();
  do{frames.push({ms:performance.now()-start,bars:[...document.querySelectorAll<HTMLElement>('.wb-command-dialog[open],.wb-command-list,.wb-context-panel,.wb-context-items')].filter(e=>e.checkVisibility()).map(e=>{const s=getComputedStyle(e);return{id:e.className,x:['auto','scroll'].includes(s.overflowX)&&e.scrollWidth>e.clientWidth+1,y:['auto','scroll'].includes(s.overflowY)&&e.scrollHeight>e.clientHeight+1};})});await new Promise(requestAnimationFrame);}while(performance.now()-start<700);
  return frames;
 },index);
 const resting=new Map(frames.at(-1)!.bars.map(x=>[x.id,x]));
 for(const frame of frames)for(const bar of frame.bars){const final=resting.get(bar.id)!;assert.ok(!bar.x||final.x,`${r.id} ${width}: transient horizontal scrollbar on ${bar.id} at ${frame.ms}ms`);assert.ok(!bar.y||final.y,`${r.id} ${width}: transient vertical scrollbar on ${bar.id} at ${frame.ms}ms`);}
 // Long real content must still be scrollable and its last action reachable.
 await p.evaluate(category=>{(window as any).api.close();(window as any).api.update({items:Array.from({length:30},(_,i)=>({id:'long-'+i,label:'長い操作項目 '+i,description:'内容を確認して、この操作を実行します。',...(category==='commands'?{group:'Operations'}:{})}))});(window as any).api.open();},r.category);
 await p.evaluate(async()=>{await Promise.all(document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})));});
 const last=p.locator(r.category==='commands'?'[data-command=long-29]':'[data-menu-action=long-29]');await nativeClick(p,last);
 assert.equal(await p.evaluate(cat=>(window as any).api.getState()[cat==='commands'?'lastCommand':'lastAction'],r.category),'long-29',r.id+' real last action');
 results.push({id:r.id,width,frames:frames.length,lastActionReachable:true});console.log('PASS arrival',engine,width,r.id);
}catch(error){failures.push({id:r.id,width,message:String(error)});console.log('FAIL arrival',r.id,width,String(error));}
fs.writeFileSync(out+'/results.json',JSON.stringify({engine,results,errors,failures},null,2));}}
assert.deepEqual(errors,[]);assert.deepEqual(failures,[],'Opening and long-content regressions are recorded in results.json');
}finally{await browser.close();await server.close();}
