import type {Page} from 'playwright';
import {paintedTextContrast} from './painted-text-contrast.ts';

/** Check selected text: flat opaque paint has a fast path; layered paint is sampled.
 * Select the measurement from the current CSS, never from a list of skin IDs.
 */
export async function lightSelectedContrast(page:Page,ids:string[],selector='[data-selected=true],[aria-current=page],[aria-current=step],[aria-pressed=true]') {
 const result=await page.evaluate(({ids,selector})=>{
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')!;
  const rgba=(color:string)=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=color;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data];};
  const lum=(c:number[])=>c.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
  const failures:{id:string;text:string;ratio:number}[]=[],probes:{id:string;index:number}[]=[];let checked=0;
  for(const id of ids){
   const host=document.querySelector(`[data-part="${CSS.escape(id)}"]`);
   if(!host)throw Error('Missing contrast fixture: '+id);
   const children=[...host.querySelectorAll('*')],sampled=new Set<Element>();
   const walker=document.createTreeWalker(host,NodeFilter.SHOW_TEXT);let node:Node|null;
   while(node=walker.nextNode()){
    const text=node.textContent?.trim(),el=node.parentElement;
    if(!text||!el||!el.closest(selector)||el.getBoundingClientRect().width<1||el.closest('[aria-hidden=true],:disabled,[aria-disabled=true]')||!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}))continue;
    const style=getComputedStyle(el);
    if(style.clip==='rect(0px, 0px, 0px, 0px)'||style.clipPath==='inset(50%)')continue;
    const fg=rgba(style.webkitTextFillColor||style.color);let bg:number[]|undefined,parent:Element|null=el,complex=fg[3]!==255;
    while(parent){
     const s=getComputedStyle(parent);
     // Pseudo-elements may cover only part of a label, be hidden, use masks,
     // or use currentColor. Their backgroundColor alone is not the backing.
     const pseudo=['::before','::after'].some(which=>{
      const p=getComputedStyle(parent!,which);
      return p.content!=='none'&&p.content!=='normal'&&p.display!=='none'&&p.visibility!=='hidden'&&Number(p.opacity)>0;
     });
     if(pseudo||s.backgroundImage!=='none'||Number(s.opacity)!==1){complex=true;break;}
     const c=rgba(s.backgroundColor);
     if(c[3]===255){bg=c;break;}
     if(c[3]>0){complex=true;break;}
     parent=parent.parentElement;
    }
    if(complex||!bg){
     if(!sampled.has(el)){sampled.add(el);probes.push({id,index:el===host?-1:children.indexOf(el)});}
     continue;
    }
    const a=lum(fg),b=lum(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);checked++;
    const large=parseFloat(style.fontSize)>=24||(parseFloat(style.fontSize)>=18.66&&parseInt(style.fontWeight)>=700);
    if(ratio<(large?3:4.5))failures.push({id,text,ratio});
   }
  }
  return{checked,failures,probes};
 },{ids,selector});
 for(const probe of result.probes){
  const host=page.locator(`[data-part="${probe.id}"]`),target=probe.index<0?host:host.locator('*').nth(probe.index);
  for(const sample of await paintedTextContrast(page,target)){
   result.checked++;
   if(sample.ratio<sample.minimum)result.failures.push({id:probe.id,text:sample.text,ratio:sample.ratio});
  }
 }
 return{checked:result.checked,failures:result.failures};
}
