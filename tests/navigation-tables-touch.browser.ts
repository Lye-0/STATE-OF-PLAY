import fs from'node:fs';import assert from'node:assert/strict';import{chromium,webkit}from'playwright';import{navigationTablesFixture}from'./navigation-tables-fixture.ts';import{createComponentServer,openComponentFixture}from'./component-server.ts';
const engine=process.env.SOP_BROWSER??'chromium',out='.test-output/nt/touch-'+engine,{records,fixture}=navigationTablesFixture(out),s=await createComponentServer('nt-touch-'+engine);await s.listen();const b=engine==='webkit'?await webkit.launch():await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})}),passed:string[]=[],errors:string[]=[];try{const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});p.setDefaultTimeout(7000);p.on('pageerror',e=>errors.push(e.message));await openComponentFixture(p,s.resolvedUrls!.local[0]+fixture+'/index.html');assert.equal(await p.evaluate(()=>matchMedia('(pointer:coarse)').matches),true);for(const[i,r]of records.entries()){await p.evaluate(i=>(window as any).mount(i),i);if(r.category==='navigation'){const opener=p.locator('.wb-nav-mobile-open'),mobile=await opener.isVisible();if(mobile)await opener.tap();const scope=p.locator(mobile?'.wb-nav-dialog':'.wb-nav-desktop');await scope.locator('[data-nav=projects]').tap();assert.equal(await p.evaluate(()=>(window as any).api.getState().active),'projects');if(mobile){await opener.tap();await p.locator('.wb-nav-mobile-close').tap();assert.equal(await p.evaluate(()=>(window as any).api.getState().open),false);}}
else{
 const scroll=p.locator('.wb-table-scroll');
 if(!await p.locator('.wb-table-scroll-control').isVisible()){
  const stops=p.locator('.wb-column-jumps button');
  await stops.last().tap();
  await p.waitForFunction(()=>Math.abs(document.querySelector('.wb-table-scroll')!.scrollLeft)>0);
  await stops.first().tap();
  await p.waitForFunction(()=>Math.abs(document.querySelector('.wb-table-scroll')!.scrollLeft)<1);
 }
 await p.locator('[data-sort]').first().tap();
 const geometry=()=>scroll.evaluate(el=>[el.getBoundingClientRect().top,el.closest('.wb-data-frame')!.clientHeight]);
 const before=await geometry();
 await p.locator('tbody [data-row-check]').first().tap();
 assert.equal(await p.evaluate(()=>(window as any).api.getState().selected.length),1);
 assert.deepEqual(await geometry(),before,r.id+' stable selection');
 const next=p.locator('[data-table-page=next]');
 if(await next.isEnabled()){
  await next.tap();
  assert.equal(await p.evaluate(()=>(window as any).api.getState().page),2);
 }
}
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,r.id);passed.push(r.id);console.log('PASS touch',r.id);fs.writeFileSync(out+'/results.json',JSON.stringify({engine,viewport:390,isMobile:true,hasTouch:true,passed,errors},null,2));}assert.deepEqual(errors,[]);}finally{await b.close();await s.close()}
