/** Native page activation must survive the DOM replacement in both page layouts. */
import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';
import {chromium} from 'playwright';
import {createComponentServer} from './component-server.ts';
const directory=path.resolve('.test-output/pagination-focus');fs.mkdirSync(directory,{recursive:true});
const bases=(JSON.parse(fs.readFileSync('src/catalog/registry.json','utf8')) as string[]).filter(p=>p.startsWith('src/parts/pagination/')&&!p.includes('/lgc-'));
fs.writeFileSync(path.join(directory,'index.html'),'<style>body{margin:20px}#host{width:260px}</style><div id="host"></div><button id="outside">Outside</button><script type="module" src="./entry.ts"></script>');
fs.writeFileSync(path.join(directory,'entry.ts'),bases.map((base,i)=>`import {init as i${i}} from '/${base}/vanilla/init.ts';import '/${base}/styles.css';`).join('\n')+`
const inits=[${bases.map((_,i)=>'i'+i)}];window.mount=i=>{window.api?.destroy();const host=document.querySelector('#host');host.innerHTML='<div></div>';window.api=inits[i](host.firstElementChild,{defaultValue:4,totalPages:12});};window.ready=true;`);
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
 }
 console.log(`PASS ${bases.length} pagers: repeated Enter, endpoint focus and external focus retention`);
}finally{await browser.close();await server.close();}
