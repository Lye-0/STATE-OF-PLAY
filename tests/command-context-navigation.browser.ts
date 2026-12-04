import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium, webkit} from 'playwright';
import {createComponentServer, openComponentFixture} from './component-server.ts';

// The distinctive layouts expose real classification, ancestry and search.
// Exercise their data/keyboard contracts independently of their demonstration text.
const root = process.cwd();
const engine = process.env.SOP_BROWSER === 'webkit' ? 'webkit' : 'chromium';
const out = path.join(root, '.test-output/command-context-navigation-' + engine);
fs.mkdirSync(out, {recursive:true});
const parts = [
  ['commands','shelf-command'], ['commands','index-drawer-command'],
  ['commands','cabled-command'], ['contextmenus','ledger-spur-context'],
  ['contextmenus','inspection-card-context'], ['commands','aperture-command'],
  ['contextmenus','orbit-context'], ['contextmenus','facet-context'],
  ['contextmenus','ribbon-file-context'],
];
fs.writeFileSync(path.join(out,'index.html'), '<meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:20px;background:#181e20;color:white}#host{max-width:400px}</style><div id="host"></div><script type="module" src="./entry.ts"></script>');
fs.writeFileSync(path.join(out,'entry.ts'), parts.map(([cat,id],i) => `import{init as i${i}}from'/src/parts/${cat}/${id}/vanilla/init.ts';import'/src/parts/${cat}/${id}/styles.css';`).join('\n') + `
const markup=${JSON.stringify(parts.map(([cat,id])=>fs.readFileSync(path.join(root,'src/parts',cat,id,'markup.html'),'utf8')))},inits=[${parts.map((_,i)=>'i'+i)}];
window.mount=(i,options={})=>{window.api?.destroy();const host=document.querySelector('#host');host.innerHTML=markup[i];window.api=inits[i](host.firstElementChild,options)};
`);
const server = await createComponentServer('command-context-navigation-' + engine);
await server.listen();
const browser = await (engine==='webkit'?webkit:chromium).launch({headless:true, ...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const cases:string[]=[], errors:string[]=[];
try {
  const page = await browser.newPage({viewport:{width:720,height:1000},reducedMotion:'reduce'});
  page.on('pageerror', e=>errors.push(e.message));
  await openComponentFixture(page,server.resolvedUrls!.local[0]+path.relative(root,path.join(out,'index.html')));
  const mount = (index:number, options:object={})=>page.evaluate(({index,options})=>(window as any).mount(index,options),{index,options});
  const state = ()=>page.evaluate(()=>(window as any).api.getState());
  const update = (options:object)=>page.evaluate(options=>(window as any).api.update(options),options);
  const commandItems = [
    {id:'a',label:'Alpha',group:'Create'}, {id:'b',label:'Beta',group:'Navigate'},
    {id:'branch',label:'Project',group:'Navigate',children:[{id:'sub',label:'Workspace',children:[{id:'leaf',label:'Open file'}]}]},
  ];
  for (const width of [720,320]) {
    await page.setViewportSize({width,height:1000});
    for (const index of [0,1]) {
      await mount(index,{items:commandItems});
      await page.locator('.wb-command-launch').click();
      const nav=page.locator('.wb-command-groups');
      assert.equal(await nav.locator('button').count(),3);
      await nav.locator('[data-command-group="Navigate"]').click();
      assert.equal((await state()).group,'Navigate');
      assert.equal(await page.locator('[data-command]').count(),2);
      await page.locator('.wb-command-input').fill('Alpha');
      assert.equal(await page.locator('[data-command]').count(),0);
      await nav.locator('[data-command-group=""]').click();
      assert.equal(await page.locator('[data-command=a]').count(),1);
      await page.locator('.wb-command-input').fill('');
      await page.locator('[data-command=branch]').click();
      assert.deepEqual((await state()).path,['branch']);
      assert.equal((await state()).group,null);
      await page.locator('[data-command-back]').click();
      await update({group:'Create'});
      await page.evaluate(()=>{(window as any).requested=[];(window as any).api.update({onGroupChange:(v:string|null)=>(window as any).requested.push(v)})});
      await nav.locator('[data-command-group="Navigate"]').click();
      assert.equal((await state()).group,'Create','controlled category stays with its owner');
      assert.deepEqual(await page.evaluate(()=>(window as any).requested),['Navigate']);
      await update({group:'Navigate'});
      assert.equal(await page.locator('[data-command=b]').count(),1);
      await update({items:commandItems.slice(0,1)});
      assert.equal((await state()).group,null,'removed group falls back to real data');
      assert.equal(await nav.isVisible(),false);
      await page.keyboard.press('Escape');
      cases.push(`groups ${index} ${width}`);
    }
    await mount(2,{items:commandItems});
    await page.locator('.wb-command-launch').click();
    await page.locator('[data-command=branch]').click();
    await page.locator('[data-command=sub]').click();
    assert.deepEqual((await state()).path,['branch','sub']);
    await page.locator('.wb-command-ancestors [data-command-level="0"]').click();
    assert.deepEqual((await state()).path,['branch']);
    await page.locator('[data-command-root]').click();
    assert.deepEqual((await state()).path,[]);
    assert.equal(await page.locator('.wb-command-input').evaluate(e=>e===document.activeElement),true);
    await page.keyboard.press('Escape');
    cases.push(`command ancestors ${width}`);

    const contextItems=[{id:'alpha',label:'Alpha'},{id:'check',label:'Check',kind:'checkbox'},...commandItems.slice(2)];
    await mount(3,{items:contextItems});
    await page.locator('.wb-context-open').click();
    await page.keyboard.press('/');
    const search=page.locator('.wb-context-search input');
    assert.equal(await search.evaluate(e=>e===document.activeElement),true);
    await search.fill('NoMatch987');
    assert.equal(await page.locator('[data-menu-action]').count(),0);
    assert.match(await page.locator('.wb-context-status').innerText(),/一致/);
    await search.press('Escape');
    assert.equal((await state()).open,true);
    assert.equal(await search.inputValue(),'');
    await page.evaluate(()=>{(window as any).calls=0;(window as any).api.update({onAction:()=>{(window as any).calls++;return false}})});
    await search.dispatchEvent('compositionstart');
    await search.fill('Alpha');
    await search.press('Enter');
    assert.equal(await page.evaluate(()=>(window as any).calls),0);
    await search.dispatchEvent('compositionend');
    assert.equal((await state()).query,'Alpha');
    await search.press('Enter');
    await page.waitForFunction(()=>(window as any).calls===1);
    await page.keyboard.press('/');
    await search.fill('Check');
    await search.press('ArrowDown');
    await page.keyboard.press('Enter');
    assert.equal((await state()).checked.check,true);
    await page.keyboard.press('/');
    await search.press('Escape');
    await search.fill('Project');
    await search.press('Enter');
    assert.deepEqual((await state()).path,['branch']);
    assert.equal((await state()).query,'');
    await page.keyboard.press('Escape');
    assert.deepEqual((await state()).path,[]);
    await page.keyboard.press('Escape');
    assert.equal((await state()).open,false);
    cases.push(`context search/IME/actions ${width}`);

    await mount(4,{items:contextItems});
    await page.locator('.wb-context-open').click();
    await page.locator('[data-menu-action=branch]').click();
    await page.locator('[data-menu-action=sub]').click();
    await page.locator('.wb-context-ancestors [data-menu-level="0"]').click();
    assert.deepEqual((await state()).path,['branch']);
    await page.locator('.wb-context-ancestors [data-menu-level="-1"]').click();
    assert.deepEqual((await state()).path,[]);
    assert.equal(await page.locator('[data-menu-action=branch]').evaluate(e=>e===document.activeElement),true);
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    cases.push(`context ancestors ${width}`);
  }

  await page.setViewportSize({width:720,height:1000});
  await page.emulateMedia({reducedMotion:'no-preference'});
  for (const index of [5]) {
    await mount(index);
    await page.evaluate(()=>(window as any).api.open());
    // Compare the timeline's phase, not a timestamp-sensitive screenshot.
    const continuity=await page.evaluate(async()=>{
      const selector='[data-command],[data-menu-action]';
      const pick=()=>[...document.querySelectorAll(selector)].flatMap(node=>node.getAnimations().filter(a=>a.effect?.getTiming().iterations===Infinity).map(a=>({node,a})))[0];
      await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame);
      const before=pick(); if(!before)throw new Error('Expected a real continuous animation');
      const id=before.node.getAttribute('data-command')??before.node.getAttribute('data-menu-action');
      const oldTime=Number(before.a.currentTime),at=performance.now();
      (window as any).api.update({label:'Updated title'});
      const after=pick();
      return {id,afterId:after.node.getAttribute('data-command')??after.node.getAttribute('data-menu-action'),delta:Number(after.a.currentTime)-oldTime,elapsed:performance.now()-at};
    });
    assert.equal(continuity.id,continuity.afterId);
    // CSS animation time is sampled at the last render frame. Under load that
    // frame can precede performance.now(), so compare a monotone bounded phase.
    assert.ok(continuity.delta>=-1&&continuity.delta<=continuity.elapsed+80,'rerender preserves loop phase: '+JSON.stringify(continuity));
    await page.evaluate(()=>(window as any).api.setPaused(true));
    assert.equal(await page.locator('.sop-wb').getAttribute('data-wb-paused'),'true');
    const times=await page.evaluate(async()=>{
      const a=document.querySelector('[data-command],[data-menu-action]')!.getAnimations().find(a=>a.effect?.getTiming().iterations===Infinity);
      if(!a)return null;
      await new Promise(requestAnimationFrame);const before=Number(a.currentTime);
      await new Promise(r=>setTimeout(r,100));return {before,after:Number(a.currentTime),state:a.playState};
    });
    if(times){assert.equal(times.state,'paused');assert.ok(Math.abs(times.before-times.after)<1);}
    const pausedPhase=await page.evaluate(()=>{
      const pick=()=>document.querySelector('[data-command],[data-menu-action]')!.getAnimations().find(a=>a.effect?.getTiming().iterations===Infinity);
      const before=pick();if(!before)return null;
      before.currentTime=3750;
      (window as any).api.update({label:'Paused update'});
      return Number(pick()?.currentTime);
    });
    if(pausedPhase!==null)assert.ok(Math.abs(pausedPhase-3750)<1,'paused rerender keeps exact phase');
    cases.push(`loop continuity/pause ${index}`);
  }
  await mount(8);await page.evaluate(()=>(window as any).api.open());
  // The continuous material now belongs to the three real ribbon batches.
  // A root-held inherited phase would invalidate the entire menu on every frame.
  const ribbons=await page.evaluate(async()=>{
    await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);
    const nodes=[...document.querySelectorAll('.wb-context-items[data-wb-compact=true]>.wb-context-batch')];
    if(document.querySelector('.sop-wb')!.getAnimations().some(a=>a.effect?.getTiming().iterations===Infinity))throw Error('The ribbon phase must not tick an inherited root variable');
    const pick=(node:Element)=>node.getAnimations().find(a=>(a as CSSAnimation).animationName==='c3-ribbon-roll'&&a.effect?.getTiming().iterations===Infinity);
    const before=nodes.map(node=>({node,a:pick(node)}));
    if(before.length!==3||before.some(r=>!r.a))throw Error('Expected the three actual ribbon animations');
    const times=before.map(r=>Number(r.a!.currentTime)),at=performance.now();
    (window as any).api.update({label:'Retained ribbons'});
    const after=[...document.querySelectorAll('.wb-context-items[data-wb-compact=true]>.wb-context-batch')];
    (window as any).ribbonPhases=before;
    return before.map((r,i)=>({sameNode:r.node===after[i],sameAnimation:r.a===pick(after[i]),delta:Number(r.a!.currentTime)-times[i],elapsed:performance.now()-at,state:r.a!.playState}));
  });
  assert.equal(ribbons.length,3);
  assert.ok(ribbons.some(r=>r.state==='running'),'real ribbons must move before pausing');
  for(const ribbon of ribbons){
    assert.ok(ribbon.sameNode&&ribbon.sameAnimation,'content updates retain the real ribbon node and timeline');
    assert.ok(ribbon.delta>=-1&&ribbon.delta<=ribbon.elapsed+80,'real ribbon phase survives content rerender: '+JSON.stringify(ribbon));
  }
  await page.evaluate(()=>(window as any).api.setPaused(true));
  const held=await page.evaluate(async()=>{
    const phases=(window as any).ribbonPhases as {node:Element;a:Animation}[];
    // Flush the CSS pause request before awaiting its actual animation readiness.
    phases.forEach(r=>r.node.getAnimations());
    await Promise.all(phases.map(r=>r.a.ready));
    return phases.map(r=>({time:Number(r.a.currentTime),state:r.a.playState}));
  });
  assert.ok(held.every(r=>r.state==='paused'),'all real ribbon timelines pause');
  await page.waitForTimeout(100);
  const retained=await page.evaluate(()=>{
    const phases=(window as any).ribbonPhases as {node:Element;a:Animation}[];
    (window as any).api.update({label:'Paused ribbon update'});
    return phases.map(r=>({same:r.node.isConnected&&r.node.getAnimations().includes(r.a),time:Number(r.a.currentTime)}));
  });
  retained.forEach((r,i)=>{assert.ok(r.same,'paused update preserves actual ribbon ownership');assert.ok(Math.abs(r.time-held[i].time)<1,'paused update preserves exact phase');});
  await page.evaluate(()=>(window as any).api.setPaused(false));
  await page.waitForFunction(held=>((window as any).ribbonPhases as {node:Element;a:Animation}[]).some((r,i)=>r.node.getAnimations().includes(r.a)&&r.a.playState==='running'&&Number(r.a.currentTime)>held[i].time+20),held);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(()=>[...document.querySelectorAll('.wb-context-batch')].every(node=>node.getAnimations().every(a=>a.effect?.getTiming().iterations!==Infinity)));
  await page.emulateMedia({reducedMotion:'no-preference'});
  cases.push('three actual ribbon timelines retain phase, pause, resume and respect reduced motion');
  await mount(7);
  await page.locator('.wb-context-open').click();
  await page.keyboard.press('ArrowDown');
  const plane=await page.locator('.wb-context-items').evaluate(el=>({height:parseFloat((el as HTMLElement).style.getPropertyValue('--wb-selection-height')),visible:(el as HTMLElement).style.getPropertyValue('--wb-selection-visible')}));
  assert.ok(plane.height>20);assert.equal(plane.visible,'1');
  cases.push('real selection plane');
  for(const index of [7]){
    await page.setViewportSize({width:720,height:1000});
    await mount(index);await page.evaluate(()=>(window as any).api.open());
    await page.setViewportSize({width:260,height:1000});
    await page.waitForFunction(()=>{
      const viewport=document.querySelector<HTMLElement>('.wb-command-list,.wb-context-items')!;
      const current=viewport.querySelector<HTMLElement>('[aria-selected=true]')??(viewport.contains(document.activeElement)?document.activeElement as HTMLElement:null);
      return !!current&&Math.abs(parseFloat(viewport.style.getPropertyValue('--wb-selection-width'))-current.getBoundingClientRect().width)<1;
    });
    cases.push(`resized selection plane ${index}`);
  }
  assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({engine,cases,errors},null,2));
  console.log(`PASS ${engine}: ${cases.length} classification, search, ancestry and motion cases`);
} finally {await browser.close();await server.close();}
