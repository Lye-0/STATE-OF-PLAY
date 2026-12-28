import {createContextMenu,type ContextOptions} from './context.ts';
import {hidePanel,icon,seed} from './core.ts';

export const arcDefaults:ContextOptions={
 label:'画像の操作',targetLabel:'レシート画像',targetDescription:'画像の編集・差し替え',
 items:[
  {id:'edit',label:'編集',icon:'pencil'},
  {id:'replace',label:'変更',icon:'replace'},
  {id:'add',label:'追加',icon:'plus'},
  {id:'delete',label:'削除',icon:'trash',danger:true}
 ]
};

type Point={x:number;y:number};
export function placeArc(origin:Point,width:number,height:number,count:number){
 const fits=({x,y}:Point)=>x>=44&&x<=width-44&&y>=44&&y<=height-44&&Math.hypot(x-origin.x,y-origin.y)>=58;
 // Preserve the trigger as the centre whenever possible, then inset the fan.
 for(const inset of [0,12,24,36,48]){
  const cx=Math.min(width-inset,Math.max(inset,origin.x));
  const cy=Math.min(height-inset,Math.max(inset,origin.y));
  // Keep the 64px hit boxes apart even where the arc crosses a diagonal.
  for(const radius of [116,132,148])for(let step=0;step<24;step++){
   const rotation=Math.ceil(step/2)*15*(step%2?-1:1);
   const points=Array.from({length:count},(_,i)=>{
    const angle=(rotation-90+(i-(count-1)/2)*36)*Math.PI/180;
    return {x:cx+radius*Math.cos(angle),y:cy+radius*Math.sin(angle)};
   });
   const separate=points.every((p,i)=>points.slice(0,i).every(q=>
    Math.max(Math.abs(p.x-q.x),Math.abs(p.y-q.y))>=64));
   if(separate&&points.every(fits))return points;
  }
 }
 // Try the nearest unobstructed two-column layout. Very small screens use the scrolling menu.
 const clamp=(x:number,max:number)=>Math.max(44,Math.min(x,max-116));
 const grids:Point[][]=[];
 for(const x of [origin.x-36,origin.x+60,origin.x-132,44,width-116]){
  for(const y of [origin.y-132,origin.y+60,origin.y-36,44,height-116]){
   const grid=Array.from({length:count},(_,i)=>({x:clamp(x,width)+72*(i%2),y:clamp(y,height)+72*Math.floor(i/2)}));
   if(grid.every(fits))grids.push(grid);
  }
 }
 const distance=(ps:Point[])=>Math.max(...ps.map(p=>Math.hypot(p.x-origin.x,p.y-origin.y)));
 return grids.sort((a,b)=>distance(a)-distance(b))[0];
}

export function createArc(root:HTMLElement,options:ContextOptions={}){
 const events=new AbortController();
 const {signal}=events;
 let timer=0;
 const api=createContextMenu(root,{...arcDefaults,...seed(root,options)},{
  position(panel,trigger,items,requiresList){
   clearTimeout(timer);
   panel.inert=false;
   const viewport=window.visualViewport;
   const left=viewport?.offsetLeft??0,top=viewport?.offsetTop??0;
   const r=trigger.getBoundingClientRect();
   const x=r.left+r.width/2,y=r.top+r.height/2;
   const compact=!requiresList&&items.length>0&&items.length<=4&&items.every(a=>
    !a.children&&!a.group&&!a.shortcut&&!a.description&&(!a.kind||a.kind==='action')&&a.label.length<=3);
   const points=compact&&placeArc({x:x-left,y:y-top},viewport?.width??innerWidth,viewport?.height??innerHeight,items.length);
   panel.toggleAttribute('data-arc',!!points);
   if(!points)return false;
   panel.style.removeProperty('max-width');
   panel.style.removeProperty('max-height');
   panel.style.left=panel.style.top='0px';
   panel.style.setProperty('--ax',x+'px');
   panel.style.setProperty('--ay',y+'px');
   panel.querySelectorAll<HTMLElement>('[data-menu-action]').forEach((button,i)=>{
    button.style.setProperty('--dx',points[i].x+left-x+'px');
    button.style.setProperty('--dy',points[i].y+top-y+'px');
   });
   return true;
  },
  dismiss(panel,finish){
   if(!panel.hasAttribute('data-arc')||matchMedia('(prefers-reduced-motion: reduce)').matches||root.dataset.wbPaused==='true')return finish();
   panel.inert=true;
   timer=window.setTimeout(finish,250);
  }
 });
 const panel=root.querySelector<HTMLElement>('.wb-context-panel')!;
 const close=document.createElement('button');
 close.type='button';
 close.className='arc-close';
 close.setAttribute('aria-label','操作メニューを閉じる');
 close.innerHTML=icon('close');
 panel.append(close);
 panel.addEventListener('click',e=>{
  if((e.target===panel&&panel.hasAttribute('data-arc'))||close.contains(e.target as Node))api.close?.();
 },{signal});
 const dismiss=()=>{if(api.getState().open)api.close?.();};
 window.addEventListener('resize',dismiss,{signal});
 window.addEventListener('scroll',dismiss,{signal});
 window.visualViewport?.addEventListener('resize',dismiss,{signal});
 window.visualViewport?.addEventListener('scroll',dismiss,{signal});
 return {...api,destroy(){
  events.abort();
  api.destroy();
  clearTimeout(timer);
  hidePanel(panel);
 }};
}
