/** Run from the project root with node --experimental-strip-types tests/form-surfaces.browser.ts */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'vite';
import {chromium} from 'playwright';

const parts = ['checkboxes','radios','accordions','popups'].flatMap(category =>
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
      init${i}(host.firstElementChild);
    }`;
}).join('\n'));
const bundle = await build({configFile:false,logLevel:'error',build:{write:false,rollupOptions:{input}}});
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
try {
  const page = await browser.newPage({reducedMotion:'reduce',hasTouch:true});
  const errors:string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setContent('<!doctype html><style>body{margin:0}article{padding:12px;display:grid;justify-items:center}article[hidden]{display:none}</style><body>');
  for (const file of bundle.output) {
    if(file.fileName.endsWith('.css')) await page.addStyleTag({content:String(file.source)});
    if(file.type==='chunk' && file.isEntry) await page.addScriptTag({content:file.code});
  }
  assert.equal(await page.locator('article').count(),parts.length);
  await page.setViewportSize({width:320,height:710});
  await page.evaluate(()=>document.querySelectorAll('article').forEach(e=>e.hidden=true));
  for(const [i,id] of parts.entries()){
    const host=page.locator('article').nth(i);
    await host.evaluate(e=>e.hidden=false);
    const overflow=await host.evaluate(e=>e.scrollWidth-e.clientWidth);
    assert.ok(overflow<=1,id+' exceeds its host by '+overflow);
    if(id.startsWith('checkboxes/')){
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
        if(['oculus-dialog','split-frame-dialog','ceramic-basin-dialog'].includes(id.split('/')[1])){
          const read=()=>preview.evaluate(el=>{
            const style=getComputedStyle(el);
            return [style.width,style.color,el.firstElementChild && getComputedStyle(el.firstElementChild).boxShadow];
          });
          const before=await read();
          await choices.nth(2).tap();
          assert.notDeepEqual(await read(),before,id+' preview');
        }
      }
      await page.keyboard.press('Escape');
      await dialog.waitFor({state:'hidden'});
      assert.ok(await trigger.evaluate(el=>document.activeElement===el),id+' focus');
    }
    await host.evaluate(e=>e.hidden=true);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',parts.length,'form and dialog demos at 320px');
}finally{await browser.close()}
