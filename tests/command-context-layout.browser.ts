import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
import {currentParts} from './gallery-counts.ts';
import {createComponentServer,openComponentFixture} from './component-server.ts';

// A controls may enter from a shared origin. Once that finite opening has
// settled, resting hit areas and opposite phases of ongoing floats stay separate.
const records=currentParts().filter(r=>['commands','contextmenus'].includes(r.category)&&!r.id.startsWith('lgc-'));
const engine=process.env.SOP_BROWSER==='webkit'?'webkit':'chromium';
const fixture=path.join('.test-output','command-context-layout-'+engine);
fs.mkdirSync(fixture,{recursive:true});
fs.writeFileSync(fixture+'/index.html','<meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:20px;background:#181e20;color:#eee}#host{max-width:400px}</style><div id="host"></div><script type="module" src="./entry.ts"></script>');
fs.writeFileSync(fixture+'/entry.ts',records.map((r,i)=>`import{init as i${i}}from'/src/parts/${r.category}/${r.id}/vanilla/init.ts';import'/src/parts/${r.category}/${r.id}/styles.css';`).join('\n')+`
const markup=${JSON.stringify(records.map(r=>fs.readFileSync(`src/parts/${r.category}/${r.id}/markup.html`,'utf8')))},inits=[${records.map((_,i)=>'i'+i)}];
window.mount=(i,options={})=>{window.api?.destroy();const h=document.querySelector('#host');h.innerHTML=markup[i];window.api=inits[i](h.firstElementChild,options);window.api.open()};`);
const server=await createComponentServer('command-context-layout-'+engine);
await server.listen();
const browser=await(engine==='webkit'?webkit:chromium).launch({headless:true,...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const results:object[]=[],errors:string[]=[];
try{
  const page=await browser.newPage({viewport:{width:720,height:1000},reducedMotion:'no-preference'});
  page.on('pageerror',e=>errors.push(e.message));
  await openComponentFixture(page,server.resolvedUrls!.local[0]+fixture+'/index.html');
  async function measure(){
    await page.evaluate(async()=>{await Promise.all(document.getAnimations().filter(a=>a.effect?.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})))});
    return page.evaluate(()=>{
      const boxes=[...document.querySelectorAll<HTMLElement>('[data-command],[data-menu-action]')].map(e=>{
        const r=e.getBoundingClientRect();let left=r.left,right=r.right,top=r.top,bottom=r.bottom;
        // Offscreen reel faces are clipped by their native scrollport and do
        // not share an active hit area with the visible faces.
        for(let p=e.parentElement;p;p=p.parentElement){const s=getComputedStyle(p),b=p.getBoundingClientRect();
          if(s.overflowX!=='visible'){left=Math.max(left,b.left);right=Math.min(right,b.right)}
          if(s.overflowY!=='visible'){top=Math.max(top,b.top);bottom=Math.min(bottom,b.bottom)}
        }
        return{id:e.dataset.command??e.dataset.menuAction,rect:{left,right,top,bottom}};
      });
      const overlaps:(string|undefined)[][]=[];
      for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){
        const a=boxes[i].rect,b=boxes[j].rect;
        if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>3&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>3)overlaps.push([boxes[i].id,boxes[j].id]);
      }
      const textOverflow:object[]=[];
      for(const control of document.querySelectorAll<HTMLElement>('[data-command],[data-menu-action]')){
        const box=control.getBoundingClientRect();
        for(const child of control.querySelectorAll<HTMLElement>('strong,small,kbd,.wb-command-icon,.wb-menu-glyph,.wb-command-next,.wb-menu-chevron')){
          const r=child.getBoundingClientRect();if(!r.width||!r.height||getComputedStyle(child).visibility==='hidden')continue;
          const excess=Math.max(box.left-r.left,r.right-box.right,box.top-r.top,r.bottom-box.bottom);
          if(excess>3)textOverflow.push({id:control.dataset.command??control.dataset.menuAction,element:child.tagName,excess});
        }
      }
      return{count:boxes.length,overlaps,textOverflow};
    });
  }
  for(const width of [720,320]){
    await page.setViewportSize({width,height:1000});
    for(const [i,record]of records.entries()){
      await page.evaluate(i=>(window as any).mount(i),i);
      assert.equal(await page.locator('.sop-'+record.id).count(),1);
      const geometry=await measure();
      assert.deepEqual(geometry.overlaps,[],`${record.id}: overlapping native targets at ${width}px`);
      assert.deepEqual(geometry.textOverflow,[],`${record.id}: labels, descriptions and shortcuts fit their real controls at ${width}px`);
      if(record.id==='switch-context'){
        const marks=page.locator('.wb-context-object i[data-checked]');
        assert.equal(await marks.count(),1);
        await page.locator('[data-menu-action=notify]').click();
        assert.equal(await marks.count(),2);
        await page.locator('[data-menu-action=move]').click();
        assert.equal(await marks.count(),2,'opening a branch must preserve both launcher switches');
      }
      if(record.id==='crosshair-action-context'){
        const preview=page.locator('.wb-action-preview');
        const buttons=page.locator('[data-menu-action]');
        assert.equal(await preview.getAttribute('aria-hidden'),'true');
        await buttons.first().focus();
        await page.keyboard.press('ArrowDown');
        assert.equal(await preview.locator('span').textContent(),await buttons.nth(1).locator('strong').textContent());
        await buttons.nth(2).hover();
        assert.equal(await preview.locator('span').textContent(),await buttons.nth(2).locator('strong').textContent());
        await buttons.nth(2).click();
        assert.equal(await preview.locator('span').textContent(),await buttons.first().locator('strong').textContent());
      }
      if(record.id==='blueprint-file-context'){
        const panel=page.locator('.wb-context-panel');
        const box=await panel.boundingBox();
        assert.ok(box&&box.width<=330&&box.height<=(width===320?440:300),'Action Schematic should stay close to its trigger');
        const check=panel.locator('[aria-checked=true] .wb-menu-glyph').first();
        assert.ok(await check.locator('svg').isVisible());
        const colors=await check.evaluate(e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor]);
        assert.notEqual(colors[0],colors[1],'the check must not disappear into its active surface');
      }
      results.push({id:record.id,width,...geometry});
    }
  }
  // Radial compositions must also cope with real candidate counts, rather
  // than working only with their authored demonstration data.
  for(const id of ['ceramic-command','rail-context'])for(const width of [720,320])for(const count of [3,4,5,6,7,8]){
    await page.setViewportSize({width,height:1000});
    await page.evaluate(({i,count})=>(window as any).mount(i,{items:Array.from({length:count},(_,i)=>({id:'item'+i,label:'項目'+i,shortcut:String(i+1)}))}),{i:records.findIndex(r=>r.id===id),count});
    assert.deepEqual((await measure()).overlaps,[],`${id}: ${count} candidates at ${width}px`);
    results.push({id,width,count,customCandidates:true});
  }
  await page.setViewportSize({width:720,height:1000});
  await page.evaluate(i=>{(window as any).mount(i);(window as any).api.setPaused(true)},records.findIndex(r=>r.id==='orbit-context'));
  for(let step=0;step<20;step++){
    await page.evaluate(time=>{
      for(const e of document.querySelectorAll('[data-menu-action]'))for(const a of e.getAnimations())if(a.effect?.getTiming().iterations===Infinity)a.currentTime=time;
    },step*475);
    assert.deepEqual((await measure()).overlaps,[],'floating neighbour phases '+step);
    results.push({id:'orbit-context',phase:step*475,noOverlap:true});
  }
  assert.deepEqual(errors,[]);
  fs.writeFileSync(fixture+'/results.json',JSON.stringify({engine,results,errors},null,2));
  console.log(`PASS ${engine}: ${results.length} moving target geometry conditions`);
}finally{await browser.close();await server.close()}
