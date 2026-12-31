import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'vite';
import {chromium} from 'playwright';

const categories = ['toggles','loaders'];
const parts = categories.flatMap(category => fs.readdirSync('src/parts/'+category).map(id => ({
  id, category, source: '/src/parts/'+category+'/'+id,
  html: fs.readFileSync('src/parts/'+category+'/'+id+'/markup.html','utf8'),
})));
const dir = '.test-output/pair';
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
  await page.setContent('<!doctype html><style>body{margin:12px}*{box-sizing:border-box}</style><style>main{display:grid;justify-items:center;padding-block:50px}</style><main></main>');
  for(const file of bundle.output){
    if(file.type==='asset'&&file.fileName.endsWith('.css'))await page.addStyleTag({content:String(file.source)});
    if(file.type==='chunk'&&file.isEntry)await page.addScriptTag({content:file.code});
  }
  assert.equal(parts.filter(p=>p.category==='toggles').length,50);
  assert.equal(parts.filter(p=>p.category==='loaders').length,53);
  await page.setViewportSize({width:320,height:620});
  for(const [index,part] of parts.entries()){
    const {id,html,category}=part;
    const check=(ok:boolean,message:string)=>{if(!ok)errors.push(id+' '+message)};
    await page.evaluate(({index,html})=>{
      const host=document.querySelector('main')!;
      host.innerHTML=html;
      const w=window as any;
      w.api=w.mounts[index](host.firstElementChild,{checked:false});
    },{index,html});
    const root=page.locator('main > :first-child');
    if(category==='toggles'){
      const state=()=>root.getAttribute('aria-checked');
      const up=id==='periscope-toggle';
      const vertical=up||id==='vertical-sleeve-toggle';
      if(vertical){
        await root.press(up?'ArrowUp':'ArrowDown');
        check(await state()==='true','on follows thumb');
        await root.press(up?'ArrowDown':'ArrowUp');
        check(await state()==='false','off follows thumb');
      }
      const box=(await root.boundingBox())!;
      const x=box.x+box.width/2,y=box.y+box.height/2;
      await page.mouse.move(x,y);
      await page.mouse.down();
      await page.mouse.move(x+(vertical?0:10),y+(vertical?10:0));
      await page.keyboard.press('Escape');
      await page.mouse.up();
      check(await state()==='false','Escape followed by release');
      await root.press('Home');
      await root.tap();
      check(await state()==='true','tap');
      await root.press('Space');
      check(await state()==='false','Space');
      if(id==='screw-jack-toggle'||id==='aperture'){
        await page.keyboard.down('Space');
        await page.keyboard.down('Space');
        check(await state()==='false','held Space');
        await root.evaluate(el=>(el as HTMLElement).blur());
        await root.focus();
        await page.keyboard.up('Space');
        check(await state()==='false','blur cancels Space');
        await page.keyboard.down('Space');
        await page.keyboard.press('Escape');
        await page.keyboard.up('Space');
        check(await state()==='false','Escape cancels Space');
      }
      await page.mouse.move(x,y);
      await page.mouse.down();
      await page.mouse.move(x+(vertical?0:100),y+(up?-43:vertical?28:0),{steps:3});
      check(await root.evaluate(e=>parseFloat((e as HTMLElement).style.getPropertyValue('--p'))>=.5),'drag preview');
      await page.mouse.up();
      check(await state()==='true','drag release');
      await page.mouse.move(1,1);
      await root.evaluate(e=>{
        const b=e as HTMLButtonElement;
        b.click();b.click();
        b.getAnimations({subtree:true}).forEach(a=>a.playbackRate=.25);
      });
      const after=(await root.boundingBox())!;
      check(['width','height','x','y'].every(k=>Math.abs(after[k as keyof typeof box]-box[k as keyof typeof box])<1),'moving target');
      await root.press('Home');
      check(await state()==='false','reset');
    }else{
      const status=root.locator('[role=status]');
      await root.evaluate(()=> (window as any).api.updateFoundation({content:'受信したデータの読み込みを続けています。'.repeat(5)}));
      check((await status.innerText()).includes('受信'),'status update');
      await root.evaluate(async e=>{
        await new Promise(requestAnimationFrame);
        for(const a of e.getAnimations({subtree:true}))a.playbackRate=.25;
        (window as any).api.setPaused(true);
      });
      const running=()=>root.evaluate(e=>e.getAnimations({subtree:true}).filter(a=>a.playState==='running').length);
      check(await running()===0,'pause');
      await root.evaluate(()=> (window as any).api.setPaused(false));
      await page.waitForFunction(()=>document.querySelector('[data-motion-running=true]'));
      if(id==='four-in-flight-loader'){
        const position=()=>root.locator('circle').first().getAttribute('transform');
        const start=await position();
        await page.waitForFunction(initial=>document.querySelector('main circle')?.getAttribute('transform')!==initial,start);
        await root.evaluate(()=> (window as any).api.setPaused(true));
        const paused=await position();
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
        check(await position()===paused,'paused ball');
        await root.evaluate(()=> (window as any).api.setPaused(false));
      }else check(await running()>0,'resume');
      check(await root.evaluate(e=>{
        const stage=e.querySelector('.ct-loader-stage')?.getBoundingClientRect();
        if(!stage)return true;
        const dots=e.querySelector('.ld-dots');
        if(dots&&!e.classList.contains('sop-three-dots-loader')&&dots.clientWidth<90)return false;
        const motions=e.getAnimations({subtree:true});
        for(const ms of [0,330,710,1150,1890,2440,3310]){
          motions.forEach(a=>a.currentTime=ms);
          for(const item of e.querySelectorAll('.x-composition i,.ld-dot')){
            const r=item.getBoundingClientRect();
            if(r.top<stage.top-1||r.bottom>stage.bottom+1||r.left<stage.left-1||r.right>stage.right+1)return false;
          }
        }
        return true;
      }),'clipped or collapsed artwork');
      await page.evaluate(()=>{document.body.style.paddingTop='1200px';window.scrollTo(0,0)});
      await page.waitForFunction(()=>document.querySelector('[data-motion-running=false]'));
      check(await running()===0,'offscreen');
      await page.evaluate(()=>{document.body.style.paddingTop=''});
    }
    check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow');
    await page.evaluate(()=> (window as any).api.destroy());
  }
  console.log(errors);
  assert.deepEqual(errors,[]);
  console.log('PASS 50 toggles and 53 loaders');
}finally{await browser.close()}
