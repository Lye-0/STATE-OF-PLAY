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
    drop.dispatchEvent(new DragEvent('drop',{dataTransfer:transfer,bubbles:true,cancelable:true}));
    check(input.files?.length===1,'native file selection');
    const remove=host.querySelector<HTMLButtonElement>('[data-file-remove]')!;
    remove.scrollIntoView({block:'center'});
    const box=remove.getBoundingClientRect();
    check(remove.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2)),'unobstructed remove');
    remove.click();
    check(input.files?.length===0,'remove');
   }else{
    const input=host.querySelector<HTMLInputElement>('[data-number]')!;
    const before=input.value;
    input.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowUp',bubbles:true,cancelable:true}));
    check(Number(input.value)>Number(before),'increment');
    const range=host.querySelector<HTMLInputElement>('.ff-scale input');
    if(range){
     scales++;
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
