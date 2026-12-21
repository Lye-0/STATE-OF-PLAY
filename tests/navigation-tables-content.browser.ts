import fs from'node:fs';import assert from'node:assert/strict';import{chromium,webkit}from'playwright';import{createComponentServer,openComponentFixture}from'./component-server.ts';import{navigationTablesFixture}from'./navigation-tables-fixture.ts';import{click,settle}from'./navigation-tables-input.ts';
const engine=process.env.SOP_BROWSER??'chromium',out='.test-output/nt/content-'+engine,{records,fixture}=navigationTablesFixture(out),s=await createComponentServer('nt-content-'+engine);await s.listen();const b=engine==='webkit'?await webkit.launch():await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})}),passed:any[]=[],errors:string[]=[];try{const p=await b.newPage({viewport:{width:320,height:950},reducedMotion:'reduce'});p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));await openComponentFixture(p,s.resolvedUrls!.local[0]+fixture+'/index.html');
// Test the content edge, not just document overflow: a flush chart is still
// technically contained. Exercise container breakpoints without resizing the page.
for(const [i,record] of records.entries()){
 if(record.category!=='tables')continue;
 const failures=await p.evaluate(index=>{
  (window as any).mount(index);
  const host=document.querySelector<HTMLElement>('#host')!;
  const frame=host.querySelector<HTMLElement>('.wb-data-frame')!;
  const faults:string[]=[];
  const original=host.style.width;
  try{
   for(const width of [296,561,660,720,1000]){
    host.style.width=width+'px';
    const box=frame.getBoundingClientRect();
    for(const element of frame.querySelectorAll('.wb-data-title h3,.wb-table-search,.wb-data-footer nav,.wb-overview:not([hidden]) > *,.wb-cell-inspector')){
     const rect=element.getBoundingClientRect();
     if(!rect.width)continue;
     const gap=Math.min(rect.left-box.left,box.right-rect.right);
     if(gap<11.5)faults.push(`${width}px ${element.getAttribute('class')||element.tagName} gap ${gap}`);
    }
   }
  }finally{host.style.width=original;}
  return faults;
 },i);
 assert.deepEqual(failures,[],record.id+' reading margins');
}
for(const dir of ['ltr','rtl'])for(const[i,r]of records.entries()){const items=Array.from({length:16},(_,i)=>({id:'route-'+i,label:i===1?'資料とワークスペースを管理する長い行先名':'行先 '+i,description:'補足情報と現在の行先の説明。',href:'#safe'}));await p.evaluate(([i,o,dir])=>{(window as any).mount(i,o);document.querySelector('.sop-wb')!.setAttribute('dir',dir);},[i,r.category==='navigation'?{items,defaultActive:'route-0'}:{selectionColumnWidth:80},dir] as const);await settle(p);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,r.id+' '+dir+' page containment');
if(r.category==='navigation'){const opener=p.locator('.wb-nav-mobile-open'),mobile=await opener.isVisible();if(mobile)await click(p,opener);const scope=p.locator(mobile?'.wb-nav-dialog':'.wb-nav-desktop');await click(p,scope.locator('[data-nav=route-15]'));assert.equal(await p.evaluate(()=>(window as any).api.getState().active),'route-15');if(mobile){await click(p,opener);const rect=(await p.locator('.wb-nav-dialog').boundingBox())!;assert.ok(rect.x>=-1&&rect.x+rect.width<=321,r.id+' dense dialog');await p.keyboard.press('Escape');}}
else{await click(p,p.locator('[data-sort=size]'));await settle(p);const scroll=p.locator('.wb-table-scroll');await scroll.evaluate(e=>e.scrollLeft=getComputedStyle(e).direction==='rtl'?-e.scrollWidth:e.scrollWidth);const handle=p.locator('[data-resize=progress]');await handle.focus();await handle.press(dir==='rtl'?'ArrowLeft':'ArrowRight');assert.ok(await p.evaluate(()=>(window as any).api.getState().widths.progress>=140));await p.evaluate(()=>(window as any).api.update({rows:[],columns:[{id:'plain',label:'<b>Literal label</b>'}],loading:false,error:undefined}));assert.equal(await p.locator('thead [data-column=plain] button').innerText(),'<b>Literal label</b>\n↕');assert.equal(await p.locator('.wb-data-empty').count(),1);}
passed.push({id:r.id,dir,scenario:r.category==='navigation'?'16 routes/long label/native final target':'custom selection/real horizontal read/resize/schema empty'});console.log('PASS',dir,r.id);fs.writeFileSync(out+'/results.json',JSON.stringify({passed,errors},null,2));}
for(const id of ['progress-tube-table','ceramic-register-table']){const index=records.findIndex((r:any)=>r.id===id);if(index<0)continue;await p.evaluate(i=>(window as any).mount(i),index);await p.locator('.wb-cell-progress').first().scrollIntoViewIfNeeded();const bar=await p.locator('.wb-cell-progress>span').first().evaluate(e=>({height:e.getBoundingClientRect().height,width:e.getBoundingClientRect().width,fill:e.querySelector('i')!.getBoundingClientRect().width}));// Liquid Measures now uses a restrained 6px linear track; Progress Tubes keeps its 3D tube.
assert.ok(bar.height>=(id==='ceramic-register-table'?6:10)&&bar.width>=30&&bar.fill>0,id+' visible actual progress');}
await p.emulateMedia({forcedColors:'active'});for(const[i,r]of records.entries()){await p.evaluate(i=>(window as any).mount(i),i);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,r.id+' forced colors');const input=p.locator(r.category==='navigation'?'.wb-nav-mobile-open':'input[type=search]');if(await input.isVisible())await input.focus();}assert.deepEqual(errors,[]);console.log('PASS',passed.length,'content cases + '+records.length+' forced colors mounts');}finally{await b.close();await s.close()}
