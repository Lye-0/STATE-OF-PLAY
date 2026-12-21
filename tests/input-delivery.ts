import type {Page} from 'playwright';
import assert from 'node:assert/strict';

export async function checkInputDelivery(page:Page,category:string,count:number){
 if(category!=='uploads'&&category!=='numbers')return;
 const tested=await page.evaluate(category=>{
  const hosts=document.querySelectorAll<HTMLElement>('[data-part]');
  let scales=0;
  for(const host of hosts){
   const check=(ok:boolean,action:string)=>{if(!ok)throw Error(host.dataset.part+' '+action);};
   if(category==='uploads'){
    const drop=host.querySelector<HTMLElement>('[data-drop]')!;
    const input=host.querySelector<HTMLInputElement>('[data-upload]')!;
    const transfer=new DataTransfer();
    transfer.items.add(new File(['local'],'資料の長い名前'.repeat(12)+'.txt',{type:'text/plain'}));
    drop.dispatchEvent(new DragEvent('dragenter',{dataTransfer:transfer,bubbles:true,cancelable:true}));
    const invite=host.querySelector('[data-invite]');
    if(invite)check(invite.textContent?.includes('離')===true,'release instruction');
    drop.dispatchEvent(new DragEvent('drop',{dataTransfer:transfer,bubbles:true,cancelable:true}));
    check(input.files?.length===1,'native file selection');
    const remove=host.querySelector<HTMLButtonElement>('[data-file-remove]')!;
    remove.scrollIntoView({block:'center'});
    const box=remove.getBoundingClientRect();
    check(remove.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)),'unobstructed remove');
    remove.click();
    check(input.files?.length===0,'remove');
    if(host.querySelector('.intake-scene')&&input.multiple){
     transfer.items.add(new File(['second'],'校正.pdf',{type:'application/pdf'}));
     drop.dispatchEvent(new DragEvent('drop',{dataTransfer:transfer,bubbles:true,cancelable:true}));
     const preview=host.querySelector('.intake-scene b')!;
     check(preview.textContent==='PDF','last item shown');
     host.querySelector<HTMLButtonElement>('[data-inspect]')!.click();
     host.querySelector('ul')!.dispatchEvent(new PointerEvent('pointerleave'));
     check(preview.textContent==='TXT','pinned preview survives pointer exit');
     check(input.files?.length===2,'preview preserves selection');
     host.querySelector<HTMLButtonElement>('[data-file-remove]')!.click();
     check(preview.textContent==='PDF','removed pin releases preview');
     host.querySelector<HTMLButtonElement>('[data-file-remove]')!.click();
    }
   }else{
    const input=host.querySelector<HTMLInputElement>('[data-number]')!;
    const before=input.value;
    input.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowUp',bubbles:true,cancelable:true}));
    check(Number(input.value)>Number(before),'increment');
    const range=host.querySelector<HTMLInputElement>('.ff-scale input');
    if(range){
     scales++;
     if(host.dataset.part==='split-digit-stepper'){
      const keys=host.querySelectorAll<HTMLElement>('.ff-scale i');
      check(keys.length===25&&Array.from(keys).every(key=>key.clientWidth>=24&&key.scrollWidth<=key.clientWidth),'matrix labels fit their targets');
     }
     range.value=range.min;
     range.dispatchEvent(new Event('input',{bubbles:true}));
     check(input.value===range.min,'instrument commits to spinbutton');
    }
   }
  }
  return {count:hosts.length,scales};
 },category);
 assert.equal(tested.count,count);
 if(category==='numbers')assert.ok(tested.scales>0);
}
