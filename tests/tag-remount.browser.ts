import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'playwright';
import {createComponentServer} from './component-server.ts';
const directory=path.resolve('.test-output/tag-remount');fs.mkdirSync(directory,{recursive:true});
fs.writeFileSync(path.join(directory,'entry.tsx'),`import React from 'react';import{createRoot}from'react-dom/client';
import Essential from '../../src/parts/badges/essential-tags/react/EssentialTags.tsx';
import Aurora from '../../src/parts/badges/aurora-tags/react/AuroraTags.tsx';
import{init as initEssential}from'../../src/parts/badges/essential-tags/vanilla/init.ts';
import{init as initAurora}from'../../src/parts/badges/aurora-tags/vanilla/init.ts';
window.calls=[];const components=[Essential,Aurora],inits=[initEssential,initAurora];let root,api;
window.mountReact=i=>{root?.unmount();root=createRoot(document.querySelector('#react'));const C=components[i];root.render(<React.StrictMode><C selectable removable name="topics" defaultValue={['ready']} onValueChange={v=>window.calls.push(v)}/><C selectable name="other"/></React.StrictMode>)};
window.mountDOM=i=>{api?.destroy();const el=document.querySelector('#dom');api=inits[i](el,{selectable:true,removable:true,name:'domTopics',defaultValue:['ready']});};window.teardown=()=>{root?.unmount();api?.destroy()};window.ready=true;`);
fs.writeFileSync(path.join(directory,'index.html'),'<meta charset="utf-8"><link rel="icon" href="data:,"><form><div id="react"></div><div id="dom"></div></form><script type="module" src="./entry.tsx"></script>');
const server=await createComponentServer('tag-remount');await server.listen();const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});const errors:string[]=[];
try{const page=await browser.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(server.resolvedUrls!.local[0]+'.test-output/tag-remount/index.html',{timeout:120000});await page.waitForFunction(()=>(window as any).ready,undefined,{timeout:120000});
 for(const i of [0,1]){await page.evaluate(i=>(window as any).mountReact(i),i);const first=page.locator('#react>.sop-foundation').first();await first.locator('[data-tag-select]').first().waitFor();assert.equal(await first.locator('.ff-tag').count(),4,'StrictMode owns exactly one set of tags');assert.equal(await page.locator('#react>.sop-foundation').nth(1).locator('.ff-tag').count(),4,'multiple instances stay isolated');const choice=first.locator('[data-tag-select="design"]');await choice.locator('..').click();assert.equal(await choice.isChecked(),true);assert.deepEqual(await page.locator('form').evaluate((e:HTMLFormElement)=>new FormData(e).getAll('topics')),['design','ready']);await first.locator('[data-tag-remove="design"]').click();assert.equal(await first.locator('.ff-tag').count(),3);assert.equal(await page.locator('#react>.sop-foundation').nth(1).locator('.ff-tag').count(),4);
 for(let cycle=0;cycle<3;cycle++){await page.evaluate(i=>(window as any).mountDOM(i),i);assert.equal(await page.locator('#dom .ff-tag').count(),4,'destroy/remount on the same native host leaves no stale tags');}
 console.log('PASS',i===0?'generic':'Sequence','StrictMode, native form selection, deletion, isolation and repeated host remount');}
 await page.evaluate(()=>(window as any).teardown());assert.equal(await page.locator('#react .ff-tag').count(),0);assert.deepEqual(errors,[]);
}finally{await browser.close();await server.close()}
