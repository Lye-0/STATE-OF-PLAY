/** Run from the project root with node --experimental-strip-types tests/form-surfaces.browser.ts */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'vite';
import {chromium} from 'playwright';

const parts = ['buttons','links','popups','scrollbars','checkboxes','radios','accordions'].flatMap(category =>
  fs.readdirSync('src/parts/'+category).map(id => category+'/'+id));
const directory = '.test-output/form-surfaces';
fs.mkdirSync(directory, {recursive:true});
const input = directory+'/entry.js';
fs.writeFileSync(input, parts.map((part,i) => {
  const markup = fs.readFileSync('src/parts/'+part+'/markup.html','utf8');
  return `import {init as init${i}} from '/src/parts/${part}/vanilla/init.ts';
    import '/src/parts/${part}/styles.css';
    {
      const host=document.createElement('article');
      host.innerHTML=${JSON.stringify(markup)};
      document.body.append(host);
      const content=host.querySelector('.sop-scroll-content');
      if(content)content.innerHTML='<div style="height:900px;width:900px"></div>';
      host.api=init${i}(host.firstElementChild);
    }`;
}).join('\n'));
const bundle = await build({configFile:false,logLevel:'error',build:{write:false,rollupOptions:{input}}});
assert.ok('output' in bundle, 'Expected a single fixture bundle');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
try {
  const page = await browser.newPage({reducedMotion:'reduce',hasTouch:true});
  const errors:string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setContent('<!doctype html><style>body{margin:0}article{padding:12px;display:grid;justify-items:center}article:has(.sop-scroll-area){grid-template-columns:minmax(0,1fr)}article[hidden]{display:none}</style><body>');
  for (const file of bundle.output) {
    if(file.type==='asset' && file.fileName.endsWith('.css')) await page.addStyleTag({content:String(file.source)});
    if(file.type==='chunk' && file.isEntry) await page.addScriptTag({content:file.code});
  }
  assert.equal(await page.locator('article').count(),parts.length);
  await page.setViewportSize({width:320,height:710});
  await page.evaluate(()=>document.querySelectorAll('article').forEach(e=>e.hidden=true));
  for(const [i,id] of parts.entries()){
    const host=page.locator('article').nth(i);
    await host.evaluate(e=>e.removeAttribute('hidden'));
    const overflow=await host.evaluate(e=>e.scrollWidth-e.clientWidth);
    assert.ok(overflow<=1,id+' exceeds its host by '+overflow);
    if(id.startsWith('buttons/') || id.startsWith('links/')){
      const action=host.locator('button,a').first();
      const button=id.startsWith('buttons/');
      if(!button) assert.ok(await action.getAttribute('href'),id);
      await action.evaluate(el=>{
        el.addEventListener('click',event=>{
          event.preventDefault();
          el.dataset.activations=String(Number(el.dataset.activations || 0)+1);
        });
      });
      await action.tap();
      await action.press('Enter');
      assert.equal(await action.getAttribute('data-activations'),'2',id);
      if(button){
        const busy=(value:boolean)=>host.evaluate((node,loading)=>{
          (node as HTMLElement & {api:{setLoading(value:boolean):void}}).api.setLoading(loading);
        },value);
        const size=()=>action.evaluate(el=>{
          if(!(el instanceof HTMLButtonElement)) throw new Error('Expected a button');
          return [el.offsetWidth,el.offsetHeight];
        });
        const initial=await size();
        await busy(true);
        await action.evaluate(el=>{
          if(!(el instanceof HTMLButtonElement)) throw new Error('Expected a button');
          el.click();
        });
        assert.equal(await action.getAttribute('data-activations'),'2',id);
        assert.deepEqual(await size(),initial,id+' loading');
        await busy(false);
        await action.press('Space');
        assert.equal(await action.getAttribute('data-activations'),'3',id);
      }
      const fits=await action.evaluate(el=>{
        el.style.maxWidth='225px';
        const label=el.querySelector('.sop-action-label,.sop-link-label')!;
        label.textContent='プロジェクトの設定と共有範囲をもう一度確認する';
        const frame=el.getBoundingClientRect(), text=label.getBoundingClientRect();
        return text.left>=frame.left-1 && text.right<=frame.right+1 && text.bottom<=frame.bottom+1;
      });
      assert.ok(fits,id+' long label');
    }else if(id.startsWith('checkboxes/')){
      const input=host.locator('input[type=checkbox]');
      const start=await input.isChecked();
      await host.locator('label').first().tap();
      assert.equal(await input.isChecked(),!start,id);
      await input.press('Space');
      assert.equal(await input.isChecked(),start,id);
    }else if(id.startsWith('radios/')){
      const inputs=host.locator('input[type=radio]');
      await inputs.first().tap();
      assert.ok(await inputs.first().isChecked(),id);
      await inputs.first().press('ArrowDown');
      assert.ok(await inputs.nth(1).isChecked(),id);
      assert.equal(await host.locator('input:checked').count(),1,id);
    }else if(id.startsWith('accordions/')){
      const button=host.locator('.sop-accordion-trigger').nth(1);
      const previous=await button.getAttribute('aria-expanded');
      await button.tap();
      assert.notEqual(await button.getAttribute('aria-expanded'),previous,id);
      await button.press('Enter');
      assert.equal(await button.getAttribute('aria-expanded'),previous,id);
    }else if(id.startsWith('scrollbars/')){
      const rail=host.locator('[role=scrollbar]');
      for(const orientation of ['vertical','horizontal'] as const){
        await host.evaluate((el,axis)=>{
          const api=(el as HTMLElement & {api:{setOrientation(value:string):void;refresh():void}}).api;
          api.setOrientation(axis);
          api.refresh();
        },orientation);
        await rail.waitFor({state:'visible'});
        assert.equal(await rail.getAttribute('aria-orientation'),orientation,id);
        for(const [key,expected] of [['End','100'],['Home','0']]){
          await rail.press(key);
          await page.waitForFunction(([index,value])=>
            document.querySelectorAll('article')[Number(index)].querySelector('[role=scrollbar]')?.getAttribute('aria-valuenow')===value,
            [i,expected],{timeout:3000});
          assert.ok(await rail.evaluate(el=>{
            const track=el.getBoundingClientRect();
            const thumb=el.querySelector('.sop-scroll-thumb')!.getBoundingClientRect();
            return thumb.left>=track.left-1 && thumb.right<=track.right+1 && thumb.top>=track.top-1 && thumb.bottom<=track.bottom+1;
          }),id+' thumb at '+key);
        }
      }
    }else{
      const trigger=host.locator('[data-popup-open]');
      await trigger.focus();
      await trigger.tap();
      const dialog=host.locator('dialog');
      assert.ok(await dialog.isVisible(),id);
      assert.ok(await dialog.evaluate(d=>{
        const r=d.getBoundingClientRect();
        const shell=d.querySelector('.sop-popup-shell')!;
        return r.left>=0 && r.right<=innerWidth+1 && shell.scrollWidth<=shell.clientWidth+1;
      }),id+' dialog bounds');
      const choices=dialog.locator('.pp-options input');
      if(await choices.count()){
        await choices.nth(1).tap();
        assert.ok(await choices.nth(1).isChecked(),id);
        const preview=dialog.locator('.pp-study');
        if(await preview.count()){
          // Track the illustration independently of the selected label.
          const read=()=>preview.evaluate(el=>[el,...el.querySelectorAll('i')].map(node=>
            [null,'::after'].map(pseudo=>{
              const style=getComputedStyle(node,pseudo);
              return [style.width,style.height,style.opacity,style.translate,style.transform,
                style.color,style.backgroundColor,style.boxShadow,style.fontFamily,style.clipPath];
            })));
          const before=await read();
          const next=await choices.count()>2 ? 2 : 0;
          await choices.nth(next).tap();
          assert.notDeepEqual(await read(),before,id+' preview');
        }
      }
      await page.keyboard.press('Escape');
      await dialog.waitFor({state:'hidden'});
      assert.ok(await trigger.evaluate(el=>document.activeElement===el),id+' focus');
    }
    await host.evaluate(e=>e.setAttribute('hidden',''));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',parts.length,'action, link, form, dialog and scrollbar demos at 320px');
}finally{await browser.close()}
