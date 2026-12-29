import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'vite';
import {chromium} from 'playwright';

const categories = ['pagination', 'breadcrumbs', 'badges', 'avatars'];
const parts = categories.flatMap(category => fs.readdirSync('src/parts/'+category).map(id => ({
  id, category, source: '/src/parts/'+category+'/'+id,
  html: fs.readFileSync('src/parts/'+category+'/'+id+'/markup.html','utf8'),
})));
const dir = '.test-output/compact-collections';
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
  for(const width of [720,320]){
    await page.setViewportSize({width,height:840});
    const issues=await page.evaluate(async parts=>{
      const host=document.querySelector('main')!;
      const issues:string[]=[];
      const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      for(const [index,{category,id,html}] of parts.entries()){
        const check=(condition:boolean,issue:string)=>{if(!condition)issues.push(id+' '+issue);};
        host.innerHTML=html;
        const api=(window as any).mounts[index](host.firstElementChild);
        const get=(selector:string)=>host.querySelector<HTMLElement>(selector)!;
        const fits=()=>check(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
        fits();
        if(category==='pagination'){
          const next=()=>get('[aria-label="次のページ"]');
          const start=next().getBoundingClientRect();
          next().focus();next().click();next().click();
          check(Number(api.getData())===6,'repeated next');
          const end=next().getBoundingClientRect();
          check(Math.abs(start.left-end.left)<1&&Math.abs(start.top-end.top)<1,'moving step button');
          const seek=host.querySelector<HTMLInputElement>('.ff-page-seek');
          if(seek){
            seek.value='9';seek.dispatchEvent(new Event('input'));
            check(api.getData()===6&&get('[data-page-info] strong').textContent==='09','seek preview');
            seek.dispatchEvent(new Event('change'));
            check(api.getData()===9,'seek commit');
            api.updateFoundation({paginationLayout:'inline',hrefForPage:(page:number)=>'#'+page});
            check(!seek.isConnected,'seek should not replace native links');
            check(get('a[aria-current=page]').getAttribute('href')==='#9','current native page link');
          }
        }else if(category==='breadcrumbs'){
          const more=get('[data-crumb-more]');
          if(more){
            more.click();
            const panel=get('[data-crumb-menu]');
            const links=panel.querySelectorAll('a[href]');
            check(panel.offsetWidth>0,'hidden ancestors');
            links[0]?.dispatchEvent(new KeyboardEvent('keydown',{key:'End',bubbles:true}));
            check(document.activeElement===links[links.length-1],'last ancestor');
            document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
            check(document.activeElement===more,'restore focus');
          }
        }else if(category==='badges'){
          const input=host.querySelector<HTMLInputElement>('[data-tag-select]');
          if(input){
            const initial=input.checked;
            input.closest('label')!.click();
            check(input.checked!==initial,'label did not select');
            input.click();
            check(input.checked===initial,'cancel selection');
          }
          const remove=get('[data-tag-remove]');
          if(remove){
            const count=host.querySelectorAll('[data-tag-remove]').length;
            remove.click();
            check(host.querySelectorAll('[data-tag-remove]').length===count-1,'remove');
          }
        }else{
          const people=host.querySelectorAll<HTMLElement>('[data-user]');
          people[1].click();
          check(people[1].dataset.selected==='true','selection');
          api.update({users:[{id:'long',name:'共同制作プロジェクトの担当者名がとても長い場合',subtitle:'チームの進行管理'}]});
        }
        if(innerWidth===320)for(const a of document.getAnimations())a.updatePlaybackRate(.25);
        await frame();
        fits();
        api.destroy();
        host.replaceChildren();
      }
      return issues;
    },parts);
    console.log(width,parts.length,issues);
    errors.push(...issues);
  }
  const mount=async(id:string)=>{
    const index=parts.findIndex(part=>part.id===id);
    await page.evaluate(({index,html})=>{
      const w=window as any;
      w.part?.destroy();
      const host=document.querySelector('main')!;
      host.innerHTML=html;
      w.part=w.mounts[index](host.firstElementChild);
    },{index,html:parts[index].html});
  };
  await mount('bead-track-pages');
  await page.locator('[aria-label="次のページ"]').tap();
  const current=page.locator('[aria-current=page]');
  assert.equal(await current.getAttribute('data-page'),'5');
  const slider=page.locator('.ff-page-seek');
  await slider.press('End');
  assert.equal(await current.getAttribute('data-page'),'12');
  const box=await slider.boundingBox();
  assert.ok(box);
  await page.mouse.move(box.x+box.width-8,box.y+box.height/2);
  await page.mouse.down();
  await page.mouse.move(box.x+box.width/3,box.y+box.height/2,{steps:6});
  const preview=await slider.inputValue();
  assert.notEqual(preview,'12');
  assert.equal(await current.getAttribute('data-page'),'12');
  await page.mouse.up();
  assert.equal(await current.getAttribute('data-page'),preview);

  await mount('branch-trail');
  await page.locator('[data-crumb-more]').tap();
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.locator('[data-crumb-menu] a:focus').textContent(),'app');
  await page.keyboard.press('Escape');
  assert.ok(await page.locator('[data-crumb-more]:focus').count());

  await mount('count-chip-tag');
  const tag=page.locator('.ff-tag').first();
  const checked=await tag.locator('input').isChecked();
  const count=await tag.locator('small').boundingBox();
  assert.ok(count);
  await page.touchscreen.tap(count.x+count.width/2,count.y+count.height/2);
  assert.notEqual(await tag.locator('input').isChecked(),checked);

  await mount('letterhead-profile');
  await page.locator('[data-user=rin]').tap();
  assert.equal(await page.locator('.sg-avatar-baseline').getAttribute('data-name'),'Rin Aoki');
  await page.evaluate(()=>(window as any).part.destroy());
  assert.deepEqual(errors,[]);
  console.log('PASS touch, seek preview, keyboard, tag count hit area and avatar caption');
}finally{await browser.close();}
