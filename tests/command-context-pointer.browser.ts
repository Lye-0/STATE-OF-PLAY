import {nativeClick,settle as settleMotion} from './native-pointer.ts';
import fs from'node:fs';import assert from'node:assert/strict';import{chromium,webkit}from'playwright';import{currentParts}from'./gallery-counts.ts';import{createComponentServer,openComponentFixture}from'./component-server.ts';
const engine=process.env.SOP_BROWSER==='webkit'?'webkit':'chromium',selected=process.env.CT_IDS?.split(','),records=currentParts().filter(r=>['commands','contextmenus'].includes(r.category)&&!r.id.startsWith('lgc-')&&(!selected||selected.includes(r.id)));
const fixture='.test-output/command-context-pointer-'+engine;fs.mkdirSync(fixture,{recursive:true});fs.writeFileSync(fixture+'/index.html','<meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:20px;background:#181e20;color:white}#host{max-width:400px}</style><div id="host"></div><script type="module" src="./entry.ts"></script>');
fs.writeFileSync(fixture+'/entry.ts',records.map((r,i)=>`import{init as i${i}}from'/src/parts/${r.category}/${r.id}/vanilla/init.ts';import'/src/parts/${r.category}/${r.id}/styles.css';`).join('\n')+`const markup=${JSON.stringify(records.map(r=>fs.readFileSync('src/parts/'+r.category+'/'+r.id+'/markup.html','utf8')))},inits=[${records.map((_,i)=>'i'+i)}];window.mount=i=>{window.api?.destroy();const host=document.querySelector('#host');host.innerHTML=markup[i];window.api=inits[i](host.firstElementChild,{onExecute:()=>false,onAction:()=>false})};`);
const server=await createComponentServer('command-context-pointer-'+engine);await server.listen();const browser=await(engine==='webkit'?webkit:chromium).launch({headless:true,...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const errors:string[]=[],cases:object[]=[];
try{
 const p=await browser.newPage({viewport:{width:720,height:1000},reducedMotion:'no-preference'});p.on('pageerror',e=>errors.push(e.message));await openComponentFixture(p,server.resolvedUrls!.local[0]+fixture+'/index.html');
 const settle=()=>settleMotion(p);
 const click=(locator:import('playwright').Locator)=>nativeClick(p,locator);
 for(const width of [720,320]){await p.setViewportSize({width,height:1000});for(const[i,r]of records.entries()){
  console.log('CHECK pointer',engine,width,r.id);await p.evaluate(i=>(window as any).mount(i),i);const command=r.category==='commands';await click(p.locator(command?'.wb-command-launch':'.wb-context-open'));await settle();assert.equal(await p.evaluate(()=>(window as any).api.getState().open),true);
  if(r.id==='arc-bloom-context'){
   const close=p.locator('.arc-close');
   assert.deepEqual(await p.locator('[data-menu-action] strong').allTextContents(),['編集','変更','追加','削除']);
   await click(close);
   await p.locator('.wb-context-panel').waitFor({state:'hidden'});
   await p.locator('#host').evaluate(el=>el.style.paddingTop='300px');
   await click(p.locator('.wb-context-open'));
   await settle();
   const origin=await close.boundingBox();
   assert.ok(origin);
   const positions=await p.locator('[data-menu-action]').evaluateAll(buttons=>buttons.map(el=>{
    const {x,y,width,height}=el.getBoundingClientRect();
    if(!el.contains(document.elementFromPoint(x+width/2,y+height/2)))throw Error('Arc action obscured');
    return {x:x+width/2,y:y+height/2,width,height};
   }));
   for(const {x,y,width:w,height:h} of positions){
    assert.ok(Math.abs(w-64)<.01&&Math.abs(h-64)<.01);
    assert.ok(Math.abs(Math.hypot(x-origin.x-22,y-origin.y-22)-116)<1);
    assert.ok(x>=43&&x<=width-43);
   }
   await p.mouse.click(4,4);
   assert.equal(await p.evaluate(()=>(window as any).api.getState().open),false);
   await p.evaluate(()=>(window as any).api.open());
   await settle();
   assert.equal(await close.isVisible(),true);
  }
  const branch=p.locator(command?'[data-command]:has(.wb-command-next)':'[data-menu-action][aria-haspopup=menu]').first();if(await branch.count()){await click(branch);assert.ok(await p.evaluate(()=>(window as any).api.getState().path.length));await click(p.locator(command?'[data-command-back]:visible,[data-command-root]:visible':'[data-menu-back]:visible').first());assert.equal(await p.evaluate(()=>(window as any).api.getState().path.length),0,r.id+' real pointer return')}
  const leaf=p.locator(command?'[data-command]:not(:has(.wb-command-next)):not([aria-disabled=true])':'[role=menuitem]:not([aria-haspopup]):not([aria-disabled=true])').first();const id=await leaf.getAttribute(command?'data-command':'data-menu-action');await click(leaf);await p.waitForFunction(({command,id})=>{const s=(window as any).api.getState();return(command?s.lastCommand:s.lastAction)===id},{command,id});await p.keyboard.press('Escape');assert.equal(await p.evaluate(()=>(window as any).api.getState().open),false);if(r.id==='arc-bloom-context')await p.locator('#host').evaluate(el=>el.style.paddingTop='');
  cases.push({id:r.id,width,normalMotion:true,pointerOpenBranchReturnAndExecution:true});console.log('PASS pointer',engine,width,r.id);
 }}
 assert.deepEqual(errors,[]);fs.writeFileSync(fixture+'/results.json',JSON.stringify({engine,cases,errors},null,2));console.log('PASS',engine,cases.length,'normal-motion native pointer cases');
}finally{await browser.close();await server.close()}
