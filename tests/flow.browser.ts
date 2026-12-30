import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'vite';
import {chromium} from 'playwright';

const categories = ['skeletons', 'timelines', 'progress'];
const parts = categories.flatMap(category => fs.readdirSync('src/parts/'+category).map(id => ({
  id, category, source: '/src/parts/'+category+'/'+id,
  html: fs.readFileSync('src/parts/'+category+'/'+id+'/markup.html','utf8'),
})));
const dir = '.test-output/flow';
fs.mkdirSync(dir,{recursive:true});
const input = dir+'/fixture.js';
fs.writeFileSync(input, parts.map(({source},i) =>
  `import {init as m${i}} from "${source}/vanilla/init.ts"; import "${source}/styles.css";`
).join('\n')+'\nwindow.mounts=['+parts.map((_,i)=>'m'+i).join(',')+'];');
const bundle = await build({configFile:false,logLevel:'error',build:{
  write:false,minify:false,cssMinify:false,rollupOptions:{input},
}});
if(!('output' in bundle))throw Error('Expected one fixture bundle');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try {
  const page = await browser.newPage({hasTouch:true});
  const errors:string[]=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setContent('<!doctype html><style>body{margin:12px}*{box-sizing:border-box}</style><main></main>');
  for(const file of bundle.output){
    if(file.type==='asset'&&file.fileName.endsWith('.css'))await page.addStyleTag({content:String(file.source)});
    if(file.type==='chunk'&&file.isEntry)await page.addScriptTag({content:file.code});
  }
  assert.equal(parts.length,150);
  for(const width of [720,320]){
    await page.setViewportSize({width,height:900});
    const issues=await page.evaluate(async parts=>{
      const host=document.querySelector('main')!;
      const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      const errors:string[]=[];
      for(const [index,{id,html,category}] of parts.entries()){
        host.innerHTML=html;
        const root=host.firstElementChild as HTMLElement;
        const api=(window as any).mounts[index](root);
        const get=(selector:string)=>root.querySelector<HTMLElement>(selector)!;
        const check=(condition:boolean,message:string)=>{if(!condition)errors.push(id+' '+message);};
        const fit=()=>check(root.scrollWidth<=root.clientWidth+1,'overflow '+root.scrollWidth+'/'+root.clientWidth);
        const label='沿岸の観測データと環境音のアーカイブ'.repeat(4);
        fit();
        for(const rate of [1,.25]){
          const slow=async()=>{
            await frame();
            for(const a of root.getAnimations({subtree:true}))a.playbackRate=rate;
            await frame();
            fit();
          };
          if(category==='skeletons'){
            const h=root.offsetHeight;
            api.update({loading:false});
            await slow();
            check(!get('[data-sg-slot]').hidden,'hidden content');
            check(Math.abs(h-root.offsetHeight)<2,'sample resize '+h+'→'+root.offsetHeight);
            api.update({loading:true,rows:8,label});
            api.update({loading:false});
            api.update({loading:true,rows:4});
            check(get('[data-sg-slot]').inert,'slot');
          }else if(category==='timelines'){
            const first=get('summary');
            first.focus();
            first.dispatchEvent(new PointerEvent('pointerover',{bubbles:true}));
            first.click();
            await slow();
            first.click();first.click();first.click();
            check(!first.parentElement!.hasAttribute('open'),'reverse');
            first.dispatchEvent(new PointerEvent('pointerout',{bubbles:true}));
          }else{
            const native=get('progress') as HTMLProgressElement;
            api.updateFoundation({min:20,max:80,value:50,label});
            await slow();
            check(native.position===.5,'range');
            api.updateFoundation({value:79.99});
            check(!get('[data-progress-reading]').textContent?.includes('100'),'premature completion');
            api.updateFoundation({value:80});
            check(native.position===1,'complete');
            api.updateFoundation({indeterminate:true});
            check(native.position===-1&&root.dataset.complete==='false','indeterminate');
            api.updateFoundation({value:20,indeterminate:false});
            check(native.position===0,'restart');
          }
          fit();
        }
        if(category==='timelines'){
          api.update({items:[{id:'x',title:label,description:label,meta:label,date:label}],expanded:['x'],label});
          fit();
        }
        api.destroy();
      }
      return errors;
    },parts);
    console.log(width,issues);
    errors.push(...issues);
  }
  for(const [index,part] of parts.entries()){
    if(part.category!=='timelines')continue;
    await page.evaluate(({index,html})=>{
      const host=document.querySelector('main')!;
      host.innerHTML=html;
      (window as any).record=(window as any).mounts[index](host.firstElementChild);
    },{index,html:part.html});
    const summaries=page.locator('summary');
    await summaries.first().tap();
    assert.equal(await summaries.first().evaluate(e=>e.parentElement!.hasAttribute('open')),true,part.id);
    await summaries.first().focus();
    for(const [key,ordinal] of [['ArrowDown',1],['End',2],['ArrowUp',1],['Home',0]] as const){
      await page.keyboard.press(key);
      assert.ok(await summaries.nth(ordinal).evaluate(e=>e===document.activeElement),part.id+' '+key);
    }
    await page.keyboard.press('Space');
    assert.equal(await summaries.first().evaluate(e=>e.parentElement!.hasAttribute('open')),false,part.id);
    await page.evaluate(()=>(window as any).record.destroy());
  }
  assert.deepEqual(errors,[]);
  console.log('PASS 150 parts × 2 widths, normal and slow frames, 50 touch and keyboard histories');
}finally{await browser.close();}
