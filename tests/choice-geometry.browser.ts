/** Run from the project root with node --experimental-strip-types tests/choice-geometry.browser.ts */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'vite';
import {chromium} from 'playwright';

const parts = ['tabs','segments','dropdowns'].flatMap(category =>
  fs.readdirSync('src/parts/'+category).map(id => category+'/'+id));
const directory = '.test-output/choice-geometry';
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
assert.ok('output' in bundle, 'Expected a single fixture bundle');
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  const errors:string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setContent('<!doctype html><style>body{margin:0}article{padding:12px;display:grid;justify-items:center}article[hidden]{display:none}</style><body>');
  for (const file of bundle.output) {
    if(file.type==='asset' && file.fileName.endsWith('.css')) await page.addStyleTag({content:String(file.source)});
    if(file.type==='chunk' && file.isEntry) await page.addScriptTag({content:file.code});
  }
  assert.equal(await page.locator('article').count(),parts.length);
  for(const width of [320,440]) {
    await page.setViewportSize({width,height:720});
    const issues = await page.evaluate(ids => {
      const failures:string[] = [];
      const hosts = [...document.querySelectorAll('article')];
      hosts.forEach(host=>host.hidden=true);
      for(const [i,host] of hosts.entries()) {
        host.hidden=false;
        const root = host.firstElementChild as HTMLElement;
        const check = (ok:boolean,reason:string) => {if(!ok) failures.push(ids[i]+' '+reason)};
        const hit = (item:HTMLElement) => {
          const r = item.getBoundingClientRect();
          check(item.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)), 'hit target');
        };
        check(root.scrollWidth<=root.clientWidth+1,'outer overflow');
        const trigger = root.querySelector<HTMLButtonElement>('.sop-select-trigger');
        if(trigger) {
          const panel = root.querySelector<HTMLElement>('.sop-select-popup')!;
          for(const y of [12,530]) {
            host.style.paddingTop=y+'px';
            trigger.click();
            const box=panel.getBoundingClientRect();
            check(box.width>0 && box.bottom<=innerHeight+1 && box.top>=-1 && box.left>=0 && box.right<=innerWidth+1,'viewport');
            check(panel.scrollWidth<=panel.clientWidth+1,'list overflow');
            const option=panel.querySelectorAll<HTMLElement>('[role=option]')[y===12?1:0];
            hit(option);
            option.click();
            check(option.getAttribute('aria-selected')==='true','commit');
          }
        } else {
          const heights:number[]=[];
          for(const item of root.querySelectorAll<HTMLElement>('.sop-choice-item')) {
            (item.querySelector('input')||item).click();
            check(item.dataset.selected==='true','selection');
            hit(item);
            const label=item.querySelector<HTMLElement>('.sop-choice-label')!;
            check(label.scrollWidth<=label.clientWidth+1,'label overflow');
            heights.push(root.offsetHeight);
          }
          check(heights.length>0 && Math.max(...heights)-Math.min(...heights)<3,'height '+heights.join('/'));
        }
        host.hidden=true;
      }
      return failures;
    },parts);
    assert.deepEqual(issues,[]);
    console.log('PASS',parts.length,'selection demos at',width);
  }
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
}
