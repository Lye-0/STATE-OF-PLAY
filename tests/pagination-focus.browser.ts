/** Native page activation must survive the DOM replacement in both page layouts. */
import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';
import {chromium} from 'playwright';
import {createComponentServer} from './component-server.ts';
const directory=path.resolve('.test-output/pagination-focus');fs.mkdirSync(directory,{recursive:true});
const bases=(JSON.parse(fs.readFileSync('src/catalog/registry.json','utf8')) as string[]).filter(p=>p.startsWith('src/parts/pagination/')&&!p.includes('/lgc-'));
fs.writeFileSync(path.join(directory,'index.html'),'<style>body{margin:20px}#host{width:260px}</style><div id="host"></div><button id="outside">Outside</button><script type="module" src="./entry.ts"></script>');
fs.writeFileSync(path.join(directory,'entry.ts'),bases.map((base,i)=>`import {init as i${i}} from '/${base}/vanilla/init.ts';import '/${base}/styles.css';`).join('\n')+`
const inits=[${bases.map((_,i)=>'i'+i)}];let mountedIndex=0,mountedOptions={};window.mount=(i,options={})=>{mountedIndex=i;mountedOptions=options;window.api?.destroy();const host=document.querySelector('#host');host.innerHTML='<div></div>';window.api=inits[i](host.firstElementChild,{defaultValue:4,totalPages:12,...options});};window.remount=()=>{window.api.destroy();window.api=inits[mountedIndex](document.querySelector('#host').firstElementChild,{defaultValue:4,totalPages:12,...mountedOptions});};window.ready=true;`);
const sequenceBases=bases.filter(base=>fs.readFileSync(path.join(base,'vanilla/init.ts'),'utf8').includes('/sequence/'));
fs.writeFileSync(path.join(directory,'react.html'),'<div id="host"></div><script type="module" src="./react-entry.tsx"></script>');
fs.writeFileSync(path.join(directory,'react-entry.tsx'),`import React,{useState}from'react';import{createRoot}from'react-dom/client';import{flushSync}from'react-dom';`+sequenceBases.map((base,i)=>{const name=JSON.parse(fs.readFileSync(path.join(base,'meta.json'),'utf8')).componentName;return `import C${i} from '/${base}/react/${name}.tsx';`;}).join('\n')+`
const components=[${sequenceBases.map((_,i)=>'C'+i)}];let root;function Fixture({C,flush}){const[v,setV]=useState(998);return <><C value={v} totalPages={1000} hrefForPage={n=>'#react-'+n} onValueChange={n=>flush?flushSync(()=>setV(n)):setV(n)}/><output>{v}</output></>};window.mount=(i,flush)=>{root?.unmount();root=createRoot(document.querySelector('#host'));root.render(<React.StrictMode><Fixture C={components[i]} flush={flush}/></React.StrictMode>)};window.unmount=()=>root.unmount();window.ready=true;`);
const server=await createComponentServer('pagination-focus');await server.listen();
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
try{
 const page=await browser.newPage();await page.goto(server.resolvedUrls!.local[0]+'.test-output/pagination-focus/index.html',{timeout:120000});await page.waitForFunction(()=>(window as any).ready,undefined,{timeout:120000});
 for(let i=0;i<bases.length;i++){
  await page.evaluate(i=>(window as any).mount(i),i);
  const next=page.getByRole('button',{name:'次のページ',exact:true});await next.focus();await page.keyboard.press('Enter');await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>(window as any).api.getData()),6,bases[i]);assert.ok(await next.evaluate(e=>e===document.activeElement),bases[i]+' keeps next focus');
  await page.evaluate(()=>(window as any).api.setData(11));await next.focus();await page.keyboard.press('Enter');
  assert.equal(await page.locator('[aria-current=page]').textContent(),'12');assert.ok(await page.locator('[aria-current=page]').evaluate(e=>e===document.activeElement));
  await page.locator('#outside').focus();await page.evaluate(()=>(window as any).api.setData(5));assert.ok(await page.locator('#outside').evaluate(e=>e===document.activeElement));
  if(await page.locator('[data-sq-viewport]').count()){
   const visible=()=>page.waitForFunction(()=>{
    const windowElement=document.querySelector<HTMLElement>('[data-sq-viewport]')!,current=document.querySelector<HTMLElement>('[aria-current=page]')!;
    const a=windowElement.getBoundingClientRect(),b=current.getBoundingClientRect();return b.width>0&&b.left>=a.left-1&&b.right<=a.right+1;
   },undefined,{timeout:6000});
   for(const direction of ['ltr','rtl']){
    await page.locator('#outside').focus();
    // Initial mount can start on a distant page before any focused key exists.
    await page.evaluate(({i,direction})=>{const h=document.querySelector<HTMLElement>('#host')!;h.dir=direction;h.style.width='235px';h.style.transform='none';(window as any).mount(i,{defaultValue:999,totalPages:1000});},{i,direction});
    await visible();
    await page.evaluate(()=>(window as any).remount());await visible();
    assert.equal(await page.locator('[aria-current=page]').count(),1,bases[i]+' single committed page after remount');
    const keys=await page.locator('[data-sq-key]').evaluateAll(nodes=>nodes.map(n=>(n as HTMLElement).dataset.sqKey));
    assert.equal(new Set(keys).size,keys.length,bases[i]+' no duplicate page keys after remount');
    await page.evaluate(()=>(window as any).api.setData(500));await visible();
    await page.evaluate(()=>(window as any).api.setData(999));await visible();
    await page.evaluate(()=>{document.querySelector<HTMLElement>('#host')!.style.width='580px'});
    await page.waitForTimeout(40);
    await page.evaluate(()=>{document.querySelector<HTMLElement>('#host')!.style.width='235px'});await visible();
    await page.evaluate(()=>{document.querySelector<HTMLElement>('#host')!.style.transform='scale(.75)';(window as any).api.setData(1000)});await visible();
    assert.ok(await page.locator('#outside').evaluate(e=>e===document.activeElement),bases[i]+' reveal never steals external focus');
    await page.getByRole('button',{name:'前のページ',exact:true}).focus();await page.keyboard.press('Tab');
    await page.waitForFunction(()=>{const focused=document.activeElement as HTMLElement,windowElement=document.querySelector<HTMLElement>('[data-sq-viewport]')!;if(!windowElement.contains(focused))return false;const a=windowElement.getBoundingClientRect(),b=focused.getBoundingClientRect();return b.left>=a.left-1&&b.right<=a.right+1;},undefined,{timeout:6000});
    assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('aria-label')),'ページ 1',bases[i]+' native Tab follows DOM order in scaled host');

   }
   console.log('PASS sequence current page visible after external updates, resize and scaling',bases[i]);
  }

 }
 for(let i=0;i<bases.length;i++){
  await page.evaluate(i=>(window as any).mount(i,{defaultValue:998,totalPages:1000,hrefForPage:(n:number)=>'#page-'+n,onDataChange:(n:number)=>(window as any).api.setData(n)}),i);
  const next=page.getByRole('link',{name:'次のページ',exact:true});assert.equal(await next.getAttribute('href'),'#page-999');
  await page.evaluate(()=>history.replaceState(null,'',location.pathname));await next.focus();await page.keyboard.press('Enter');
  await page.waitForFunction(()=>location.hash==='#page-999',undefined,{timeout:6000});
  assert.equal(await page.evaluate(()=>(window as any).api.getData()),999,bases[i]+' synchronous callback value');
  await page.waitForFunction(()=>document.querySelector('[aria-label="次のページ"]')?.getAttribute('href')==='#page-1000',undefined,{timeout:6000});
 }
 // Updating a numbered link's URL during its own activation must not leave the old node behind.
 for(let i=0;i<bases.length;i++){
  await page.evaluate(i=>(window as any).mount(i,{defaultValue:998,totalPages:1000,hrefForPage:(n:number)=>'#original-'+n,onDataChange:(n:number)=>{(window as any).api.setData(n);(window as any).api.updateFoundation({hrefForPage:(page:number)=>'#updated-'+page});}}),i);
  await page.evaluate(()=>history.replaceState(null,'',location.pathname));await page.getByRole('link',{name:'ページ 999',exact:true}).click();
  await page.waitForFunction(()=>location.hash==='#original-999',undefined,{timeout:6000});
  assert.equal(await page.locator('[aria-current=page]').count(),1,bases[i]+' URL update leaves one committed page');
  assert.equal(await page.locator('[aria-current=page]').getAttribute('href'),'#updated-999');
 }
 console.log(`PASS ${bases.length} pagers: native link destination survives synchronous value update`);
 console.log(`PASS ${bases.length} pagers: repeated Enter, endpoint focus and external focus retention`);
 await page.goto(server.resolvedUrls!.local[0]+'.test-output/pagination-focus/react.html',{timeout:120000});await page.waitForFunction(()=>(window as any).ready,undefined,{timeout:120000});
 for(let i=0;i<sequenceBases.length;i++)for(const flush of [false,true])for(const method of ['Enter','click']){
  await page.evaluate(({i,flush})=>(window as any).mount(i,flush),{i,flush});await page.waitForFunction(()=>document.querySelector('output')?.textContent==='998');
  await page.evaluate(()=>history.replaceState(null,'',location.pathname));const next=page.getByRole('link',{name:'次のページ',exact:true});
  if(method==='Enter'){await next.focus();await page.keyboard.press('Enter');}else await next.click();
  await page.waitForFunction(()=>document.querySelector('output')?.textContent==='999'&&location.hash==='#react-999',undefined,{timeout:6000});
  assert.equal(await page.locator('[aria-current=page]').count(),1,sequenceBases[i]+' React single current');
  assert.equal(await next.getAttribute('href'),'#react-1000');
 }
 await page.evaluate(()=>(window as any).unmount());assert.equal(await page.locator('[data-pages]').count(),0);
 console.log(`PASS ${sequenceBases.length} sequence React StrictMode pagers: normal/flushSync controlled native links, Enter/click, unmount`);

}finally{await browser.close();await server.close();}
