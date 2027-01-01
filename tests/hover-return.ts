import assert from 'node:assert/strict';
import type {Locator, Page} from 'playwright';

/** Observe the first changed return frame in-page, before IPC can consume it. */
export async function hoverReturn(page:Page,target:Locator,property:'boxShadow'|'transform'|'filter'|'rotate'|'scale',rest:string,held:string,options:{name?:string;timeout?:number;pseudo?:string}={}){
  const timeout=options.timeout??5000,pseudo=options.pseudo,label=`${options.name??'hover target'} ${property}`;
  // Arm before moving the real pointer. A wall-clock sleep after mouse.move can
  // end before the first paint on a busy runner, or after the whole transition.
  const observer=await target.evaluateHandle((el,{property,held,timeout,pseudo})=>{
    const owner=el.closest('[data-part]')??el;
    let frame=0,timer:ReturnType<typeof setTimeout>,resolve!:(value:string|null)=>void;
    const result=new Promise<string|null>(done=>{resolve=done;});
    const finish=(value:string|null)=>{cancelAnimationFrame(frame);clearTimeout(timer);resolve(value);};
    const sample=()=>{
      const value=getComputedStyle(el,pseudo)[property];
      if(!owner.matches(':hover')&&value!==held){finish(value);return;}
      frame=requestAnimationFrame(sample);
    };
    timer=setTimeout(()=>finish(null),timeout);
    frame=requestAnimationFrame(sample);
    return{result,cancel:()=>finish(null)};
  },{property,held,timeout,pseudo});
  try{
    await page.mouse.move(0,0);
    const returning=await observer.evaluate(state=>state.result);
    assert.notEqual(returning,null,`${label} did not begin returning`);
    assert.notEqual(returning,rest,`${label} snapped back on leave`);
    assert.notEqual(returning,held,`${label} did not begin returning`);
    // An intermediate value alone does not prove that the return reaches rest.
    const element=await target.elementHandle();assert.ok(element,`${label} remains mounted`);
    try{
      const settled=await page.waitForFunction(({el,property,rest,pseudo})=>getComputedStyle(el,pseudo)[property]===rest,{el:element,property,rest,pseudo},{polling:'raf',timeout});
      await settled.dispose();
    }finally{await element.dispose();}
    return returning;
  }finally{
    await observer.evaluate(state=>state.cancel());
    await observer.dispose();
  }
}
