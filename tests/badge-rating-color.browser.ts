import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'vite';
import {chromium} from 'playwright';

const categories = ['badges', 'ratings', 'colors'];
const parts = categories.flatMap(category => fs.readdirSync('src/parts/'+category).map(id => ({
  id, category, source: '/src/parts/'+category+'/'+id,
  html: fs.readFileSync('src/parts/'+category+'/'+id+'/markup.html','utf8'),
})));
const dir = '.test-output/badge-rating-color';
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
        const fits=()=>check(document.documentElement.scrollWidth<=innerWidth+1&&root.scrollWidth<=root.clientWidth+2,'overflow');
        const sample=async()=>{
          if(innerWidth===320)for(const a of document.getAnimations())a.updatePlaybackRate(.25);
          await frame();
          fits();
        };
        fits();
        if(category==='badges'){
          for(const badge of root.querySelectorAll<HTMLElement>('small:not([hidden])')){
            check(badge.clientWidth>=badge.scrollWidth-1,'count clipped');
            const input=badge.closest('.ff-tag')?.querySelector('input');
            if(input)check(input.getAttribute('aria-describedby')===badge.id,'count description');
          }
          const items=[{value:'ready',label:'未読',badge:'8'},{value:'review',label:'保留',badge:'0'}];
          api.updateFoundation({items,selectable:true,removable:false});
          const input=get('[data-tag-select]') as HTMLInputElement;
          input.focus();
          const initial=input.checked;
          input.click();
          check(input.checked!==initial,'selection');
          api.updateFoundation({items:[{...items[0],badge:'128'},items[1]]});
          check(document.activeElement===input,'badge change lost focus');
          const count=get('small');
          check(count.textContent==='128'&&count.style.getPropertyValue('--badge-size')==='100%','count update');
          await sample();
          api.updateFoundation({items:[{value:'ready',label:'プロジェクトの開発に関するお知らせ'}]});
          check(!input.hasAttribute('aria-describedby'),'stale count');
        }else if(category==='ratings'){
          const fifth=get('[data-rank="5"]');
          const start=fifth.getBoundingClientRect();
          fifth.dispatchEvent(new PointerEvent('pointerover',{bubbles:true,pointerType:'mouse'}));
          check(api.getState().preview===5&&api.getState().value===3,'preview committed');
          await sample();
          fifth.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true}));
          check(api.getState().preview===0,'stale preview');
          fifth.click();
          get('[data-rank="2"]').click();
          check(api.getState().value===2,'interrupt');
          const end=fifth.getBoundingClientRect();
          check(Math.abs(start.left-end.left)<1&&Math.abs(start.top-end.top)<1,'target shift');
          get('.sg-rating-clear').click();
          check(api.getState().value===0,'clear');
          api.update({max:10,label:'今回のお買い物について満足度をお知らせください'});
          get('[data-rank="10"]').click();
          check(api.getState().value===10,'extended scale');
        }else{
          const initial=api.getState().value;
          const candidate=get('[data-swatch]:nth-child(2)');
          candidate.dispatchEvent(new PointerEvent('pointerover',{bubbles:true,pointerType:'mouse'}));
          check(api.getState().value===initial&&get('.sg-color-swatch').hasAttribute('data-sampling'),'palette preview');
          await sample();
          candidate.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true}));
          check(!get('.sg-color-swatch').hasAttribute('data-sampling'),'palette cancel');
          candidate.click();
          check(api.getState().value===candidate.dataset.swatch,'swatch selection');
          const hex=get('input[data-hex]') as HTMLInputElement;
          hex.value='#ggg';hex.dispatchEvent(new Event('change'));
          check(!api.getState().valid,'invalid HEX');
          hex.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));
          check(hex.value===candidate.dataset.swatch&&api.getState().valid,'cancel HEX');
          api.reset();
          check(api.getState().value===initial,'reset');
          api.update({label:'ポスターの背景色と見出しの組み合わせを確認する'});
        }
        fits();
        api.destroy();
        host.replaceChildren();
      }
      return errors;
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
  await mount('count-chip-tag');
  const badge=await page.locator('.ff-tag small').first().boundingBox();
  assert.ok(badge);
  await page.touchscreen.tap(badge.x+badge.width/2,badge.y+badge.height/2);
  assert.ok(await page.locator('[data-tag-select]').first().isChecked());
  for(const part of parts.filter(p=>p.category==='ratings'&&p.html.includes('&quot;scrub&quot;:true'))){
    await mount(part.id);
    const move=async(rank:number)=>{
      const box=await page.locator('[data-rank="'+rank+'"]').boundingBox();
      assert.ok(box);
      await page.mouse.move(box.x+box.width/2,box.y+box.height/2,{steps:4});
    };
    const score=()=>page.evaluate(()=>(window as any).part.getState());
    await move(1);
    await page.mouse.down();
    await move(5);
    assert.equal((await score()).preview,5,part.id);
    assert.equal((await score()).value,3,part.id);
    await page.mouse.up();
    assert.equal((await score()).value,5,part.id);
    await move(3);
    await page.mouse.down();
    await move(1);
    await page.mouse.move(1,1);
    await page.mouse.up();
    assert.equal((await score()).value,5,part.id+' cancel');
    await page.locator('[data-rank="2"]').tap();
    assert.equal((await score()).value,2,part.id+' tap');
  }
  await mount('ledger-mark-rating');
  await page.locator('[data-rank="4"]').tap();
  await page.keyboard.press('Home');
  assert.ok(await page.locator('[data-rank="1"] input').isChecked());
  await mount('archive-ink-color');
  await page.locator('[data-swatch]').nth(1).tap();
  assert.equal(await page.locator('input[data-hex]').inputValue(),await page.locator('[data-swatch]').nth(1).getAttribute('data-swatch'));
  await page.locator('input[data-hex]').fill('#000');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.sg-color-swatch').getAttribute('data-ratio'),'21.00:1');
  await page.evaluate(()=>(window as any).part.destroy());
  assert.deepEqual(errors,[]);
  console.log('PASS badge, rating and color interactions');
}finally{await browser.close();}
