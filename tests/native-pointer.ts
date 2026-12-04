import assert from 'node:assert/strict';
import type {Locator,Page} from 'playwright';

/** Settle active finite reflow; paused effects and ambient loops must not block input. */
export async function settle(page:Page) {
 await page.evaluate(async()=>{
  const effects=document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.getComputedTiming().iterations!==Infinity);
  await Promise.all(effects.map(a=>a.finished.catch(()=>{})));
 });
}

async function visiblePoint(target:Locator) {
 return target.evaluate(el=>{
  const rect=el.getBoundingClientRect();
  let left=Math.max(0,rect.left),right=Math.min(innerWidth,rect.right);
  let top=Math.max(0,rect.top),bottom=Math.min(innerHeight,rect.bottom);
  for(let parent=el.parentElement;parent;parent=parent.parentElement){
   const style=getComputedStyle(parent),box=parent.getBoundingClientRect();
   if(style.overflowX!=='visible'){left=Math.max(left,box.left);right=Math.min(right,box.right);}
   if(style.overflowY!=='visible'){top=Math.max(top,box.top);bottom=Math.min(bottom,box.bottom);}
   // Top-layer surfaces escape the clipping of their document ancestors.
   if(parent.matches(':modal,:popover-open'))break;
  }
  for(const fy of [.5,.25,.75,.1,.9])for(const fx of [.5,.25,.75,.1,.9]){
   const x=left+(right-left)*fx,y=top+(bottom-top)*fy,hit=document.elementFromPoint(x,y);
   if(right>left&&bottom>top&&hit&&(el===hit||el.contains(hit)))return{x,y};
  }
  return null;
 });
}

/** Trusted physical input on a visible, unclipped target. Never forces a click or freezes idle motion. */
export async function nativeClick(page:Page,target:Locator) {
 assert.ok(await target.isVisible(),'native target must be visible');
 assert.ok(await target.isEnabled(),'native target must be enabled');
 const scroll=()=>target.evaluate(e=>e.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'}));
 await scroll();await settle(page);
 let hit=await visiblePoint(target);
 if(!hit){
  // WebKit may apply the modal's initial focus scroll at the next paint.
  await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  await scroll();
  await page.evaluate(()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve())));
  hit=await visiblePoint(target);
 }
 assert.ok(hit,'native target must be unobscured: '+await target.evaluate(el=>{
  const ancestors=[];
  for(let parent=el.parentElement;parent;parent=parent.parentElement)ancestors.push({tag:parent.tagName,cls:parent.className,overflow:getComputedStyle(parent).overflow,rect:parent.getBoundingClientRect().toJSON()});
  return JSON.stringify({target:el.outerHTML,rect:el.getBoundingClientRect().toJSON(),ancestors});
 }));
 await page.mouse.move(hit.x,hit.y);await settle(page);
 hit=await visiblePoint(target);
 assert.ok(hit,'native target remains reachable after hover');
 await page.mouse.click(hit.x,hit.y);
}
