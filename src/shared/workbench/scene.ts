import {escape,clamp,selectionPlane} from './core.ts';

type Life={signal:AbortSignal;readonly dead:boolean;readonly reduced:boolean;cleanup(fn:()=>void):void};
type Frame={boxes:Map<string,DOMRect>;nodes?:Map<string,HTMLElement>;focus?:DOMRect;depth:number};
/** Author-opted presentation of real controls. State, focus and execution never wait for motion. */
export function createScene(root:HTMLElement,viewport:HTMLElement,life:Life,onSelect?:(index:number)=>void){
 const style=getComputedStyle(root),enabled=style.getPropertyValue('--wb-scene').trim()==='1';
 const letters=enabled&&style.getPropertyValue('--wb-type').trim()==='1';
 const segmenter=letters&&typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):undefined;
 const reflow=enabled&&style.getPropertyValue('--wb-reflow').trim()==='1';
 const links=enabled&&style.getPropertyValue('--wb-links').trim()==='1';
 const drag=enabled&&style.getPropertyValue('--wb-drag').trim()==='1';
 const dial=enabled&&style.getPropertyValue('--wb-dial').trim()==='1';
 const readout=enabled&&style.getPropertyValue('--wb-readout').trim()==='1';
 const response=enabled?style.getPropertyValue('--wb-response').trim():'';
 const tracking=enabled&&style.getPropertyValue('--wb-track-selection').trim()==='1';
 const duration=Number(style.getPropertyValue('--wb-arrival-ms').trim())||360;
 const floatPeriod=Number(style.getPropertyValue('--wb-float-period').trim())||0,floats=new Map<HTMLElement,Animation>();
 const animations=new Set<Animation>(),reactions=new Set<Animation>();let focus:HTMLElement|undefined,depth=0,frame=0,trackingFrame=0,drawFrame=0,pointerFrame=0,contentHeight=0,arrivalGeneration=0,dragged=false,suppressUntil=0,rebuilding=false,cancelDrag=()=>{},resetPointer=()=>{};
 const items=()=>[...viewport.querySelectorAll<HTMLElement>('[data-command],[data-menu-action]')];
 const key=(e:HTMLElement)=>e.dataset.command??e.dataset.menuAction!;
 let dialButton:HTMLButtonElement|undefined;
 let reading:HTMLElement|undefined;
 const moving=()=>!life.dead&&!life.reduced&&root.dataset.wbPaused!=='true'&&!document.hidden;
 function syncFloats(){
  for(const [node,a]of floats)if(!node.isConnected){a.cancel();floats.delete(node);}
  if(!floatPeriod)return;
  const live=moving()&&root.dataset.wbOpen==='true'&&root.dataset.wbVisible!=='false'&&viewport.dataset.wbCompact==='true';
  for(const [i,node]of items().entries()){
   let a=floats.get(node);
   if(!a&&live){a=node.animate([{transform:'translateY(-2px)',easing:'ease-in-out'},{transform:'translateY(2px)',offset:.5,easing:'ease-in-out'},{transform:'translateY(-2px)'}],{duration:floatPeriod,iterations:Infinity,easing:'linear',composite:'add'});a.id='wb-ambient-float';a.currentTime=i*1200;floats.set(node,a);}
   if(a){if(live&&a.playState==='paused')a.play();else if(!live&&a.playState==='running')a.pause();}
  }
 }
 function stop(){cancelDrag();resetPointer();arrivalGeneration++;animations.forEach(a=>a.cancel());animations.clear();reactions.clear();floats.forEach(a=>a.pause());for(const id of [frame,trackingFrame,drawFrame,pointerFrame])cancelAnimationFrame(id);frame=trackingFrame=drawFrame=pointerFrame=0;delete viewport.dataset.wbArriving;}
 function scheduleDraw(){if(drawFrame||life.dead||(!tracking&&!links))return;drawFrame=requestAnimationFrame(()=>{drawFrame=0;draw();});}
 function restingExtent(controls:HTMLElement[]){
  const v=viewport.getBoundingClientRect(),sx=v.width/Math.max(1,viewport.offsetWidth),sy=v.height/Math.max(1,viewport.offsetHeight);let right=0,bottom=0;
  // Called before arrival effects, so authored static poses count, but the
  // temporary flight and the SVG's own dimensions never enter the budget.
  for(const e of controls){const r=e.getBoundingClientRect();right=Math.max(right,(r.right-v.left)/(sx||1)+viewport.scrollLeft);bottom=Math.max(bottom,(r.bottom-v.top)/(sy||1)+viewport.scrollTop);}
  const s=getComputedStyle(viewport);return{width:right+(parseFloat(s.paddingRight)||0),height:bottom+(parseFloat(s.paddingBottom)||0)};
 }
 function follow(){
  if(!tracking||trackingFrame||!moving()||!viewport.getClientRects().length)return;
  const tick=()=>{trackingFrame=0;if(!moving())return;draw();if(focus?.getAnimations().some(a=>a.playState==='running'&&a.effect?.getTiming().iterations!==Infinity))trackingFrame=requestAnimationFrame(tick)};
  trackingFrame=requestAnimationFrame(tick);
 }
 function play(node:HTMLElement,from:Keyframe,to:Keyframe,delay=0,ms=duration,react=false){
  if(!moving())return;
  const startOpacity=from.opacity;delete from.opacity;delete to.opacity;
  const a=node.animate(react?[to,{...from,offset:.24},to]:[from,to],{duration:ms,delay,easing:'cubic-bezier(.2,.8,.2,1)',composite:'add',fill:'backwards'});
  animations.add(a);if(react)reactions.add(a);a.finished.catch(()=>{}).finally(()=>{animations.delete(a);reactions.delete(a);if(!life.dead)scheduleDraw();});
  if(startOpacity!==undefined){const alpha=node.animate([{opacity:startOpacity},{opacity:getComputedStyle(node).opacity}],{duration:ms,delay,easing:'ease-out',fill:'backwards'});animations.add(alpha);alpha.finished.catch(()=>{}).finally(()=>animations.delete(alpha));}
 }
 function draw(){
  if(tracking)selectionPlane(viewport,focus);
  if(!links)return;
  let svg=viewport.querySelector<SVGSVGElement>(':scope>.wb-scene-map');
  const controls=items();if(!controls.length||!viewport.getClientRects().length){svg?.remove();return;}
  if(!svg){svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.classList.add('wb-scene-map');svg.setAttribute('aria-hidden','true');viewport.prepend(svg);}
  const v=viewport.getBoundingClientRect(),sx=v.width/Math.max(1,viewport.offsetWidth),sy=v.height/Math.max(1,viewport.offsetHeight);
  const box=(e:HTMLElement)=>{const r=e.getBoundingClientRect();return{x:(r.left+r.width/2-v.left)/sx+viewport.scrollLeft,y:(r.top+r.height/2-v.top)/sy+viewport.scrollTop}};
  const points=controls.filter(e=>e.getAttribute('aria-disabled')!=='true').map(box);
  // The decoration must not feed its own transformed overflow back into its size.
  const height=Math.max(viewport.clientHeight,contentHeight),viewBox=`0 0 ${viewport.clientWidth} ${height}`;
  if(svg.getAttribute('viewBox')!==viewBox)svg.setAttribute('viewBox',viewBox);if(svg.style.height!==height+'px')svg.style.height=height+'px';
  const path=points.map((p,i)=>(i?'L':'M')+p.x.toFixed(2)+' '+p.y.toFixed(2)).join(' ');
  // A selected item is already identified by its actual surface. An arbitrary
  // dashed curve from the search field suggested a relationship that did not exist.
  let route=svg.querySelector('path');if(!route){route=document.createElementNS('http://www.w3.org/2000/svg','path');route.setAttribute('class','wb-scene-route');svg.append(route);}if(route.getAttribute('d')!==path)route.setAttribute('d',path);

 }
 function select(current?:HTMLElement){
  if(!enabled)return;
  if(current===focus&&!rebuilding)return;
  focus=current;
  const controls=items(),index=controls.indexOf(current!);
  root.style.setProperty('--wb-current-index',String(Math.max(0,index)));
  root.style.setProperty('--wb-current-count',String(controls.length));
  controls.forEach((e,i)=>{e.style.setProperty('--wb-distance',String(i-index));e.style.setProperty('--wb-abs-distance',String(Math.abs(i-index)));e.style.setProperty('--wb-focus',String(i===index?1:0));});
  if(dialButton){const label=current?.querySelector('strong')?.textContent??'';dialButton.querySelector('strong')!.textContent=label;dialButton.hidden=viewport.dataset.wbCompact==='false'||controls.length<2;dialButton.setAttribute('aria-label',`回して選択。現在：${label}。クリックで次、矢印キーで選択、Enterで実行`);dialButton.disabled=!!root.querySelector('[aria-busy=true]')||!controls.some(e=>e.getAttribute('aria-disabled')!=='true');}
  if(reading){reading.hidden=!current;reading.querySelector('strong')!.textContent=current?.querySelector('strong')?.textContent??'';reading.querySelector('span')!.textContent=current?.querySelector('small')?.textContent??'';}
  scheduleDraw();
  follow();

 }
 function capture(_level:number):Frame{
  if(!enabled)return{boxes:new Map(),depth};
  const boxes=new Map(items().map(e=>[key(e),e.getBoundingClientRect()])),selected=focus?.getBoundingClientRect();
  // A check/busy update can retain the same actual nodes. Do not cancel their
  // current pose mid-flight, then invent a second arrival from that pose.
  rebuilding=true;return{boxes,nodes:new Map(items().map(e=>[key(e),e])),focus:selected,depth};
 }
 function arrange(before:Frame,level:number,enter=false){
  if(!enabled)return;depth=level;root.style.setProperty('--wb-depth',String(level));
  if(!viewport.getClientRects().length){rebuilding=false;return;}
  const map=viewport.querySelector<SVGSVGElement>(':scope>.wb-scene-map');if(map)map.style.height='0px';
  const extent=restingExtent(items());contentHeight=extent.height;
  if(links)draw();
  for(const a of animations){const target=(a.effect as KeyframeEffect|null)?.target;if(target instanceof Element&&!target.isConnected){a.cancel();animations.delete(a);reactions.delete(a);}}
  select(focus);
  const entering:Animation[]=[],arriving=enter||items().some(node=>!before.boxes.has(key(node))),generation=arriving?++arrivalGeneration:arrivalGeneration;
  if(arriving){viewport.dataset.wbClipArrivalX=String(!drag&&extent.width<=viewport.clientWidth+1);viewport.dataset.wbClipArrivalY=String(extent.height<=viewport.clientHeight+1);viewport.dataset.wbArriving='true';}
  for(const [i,node]of items().entries()){
   const next=node.getBoundingClientRect(),old=before.boxes.get(key(node));
   if(reflow&&old&&before.nodes?.get(key(node))!==node&&old.width&&Math.abs(old.x-next.x)+Math.abs(old.y-next.y)>3){
    play(node,{transform:`translate(${old.x-next.x}px,${old.y-next.y}px)`},{transform:'translate(0,0)'},0,320);
   }else if(enter||!old){
    const v=viewport.getBoundingClientRect();
    if(next.bottom<v.top||next.top>v.bottom||next.right<v.left||next.left>v.right)continue;
    const s=getComputedStyle(node),x=parseFloat(s.getPropertyValue('--wb-arrive-x'))||0,y=parseFloat(s.getPropertyValue('--wb-arrive-y'))||0,turn=parseFloat(s.getPropertyValue('--wb-arrive-turn'))||0;
    const parent=before.depth!==level?before.focus:undefined;
    const sx=v.width/Math.max(1,viewport.offsetWidth),sy=v.height/Math.max(1,viewport.offsetHeight);
    const wantedX=parent?(parent.x+parent.width/2-next.x-next.width/2)*.55:x,wantedY=parent?(parent.y+parent.height/2-next.y-next.height/2)*.55:y;
    // Enter within the resting scrollport. A fly-in is visual feedback, not
    // additional scrollable content. Partially clipped/offscreen rows don't fly.
    const fitsX=next.left>=v.left-1&&next.right<=v.right+1,fitsY=next.top>=v.top-1&&next.bottom<=v.bottom+1;
    const dx=fitsX?clamp(wantedX,(v.left-next.left)/(sx||1),(v.right-next.right)/(sx||1)):0,dy=fitsY?clamp(wantedY,(v.top-next.top)/(sy||1),(v.bottom-next.bottom)/(sy||1)):0;
    const angle=Math.min(next.left-v.left,v.right-next.right,next.top-v.top,v.bottom-next.bottom)>12?clamp(turn,-3,3):0;
    play(node,{opacity:0,transform:`translate(${dx}px,${dy}px) rotate(${angle}deg) scale(.94)`},{opacity:1,transform:'translate(0,0) rotate(0deg) scale(1)'},Math.min(i,8)*18);
    entering.push(...node.getAnimations().filter(a=>animations.has(a)));
   }
  }
  rebuilding=false;
  syncFloats();
  if(arriving)void Promise.all(entering.map(a=>a.finished.catch(()=>{}))).then(()=>{if(generation===arrivalGeneration)delete viewport.dataset.wbArriving;});
  follow();
 }
 if(enabled){
  viewport.addEventListener('pointerdown',event=>{
   if(event.button!==0||!moving())return;
   const node=(event.target as Element).closest<HTMLElement>('[data-command],[data-menu-action]');
   if(!node||node.getAttribute('aria-disabled')==='true')return;
   // Feedback belongs to the pressed control, not every neighbour on hover.
   // Additive transforms preserve the authored pose and ambient motion.
   reactions.forEach(a=>a.cancel());reactions.clear();
   if(response==='typeset'){
    // A brief impression of the actual type, not a hover wave that tears words apart.
    const type=[...node.querySelectorAll<HTMLElement>('.wb-letter')];
    type.forEach((letter,i)=>play(letter,{transform:'translateY(1.5px)'},{transform:'translateY(0)'},Math.min(i,10)*5,180,true));
   }else if(response==='hinge')play(node,{transform:'perspective(900px) rotateX(-2deg)'},{transform:'perspective(900px) rotateX(0deg)'},0,200,true);
   else if(response)play(node,{transform:'scale(.985)'},{transform:'scale(1)'},0,200,true);
  },{signal:life.signal});
  let pointerTarget:HTMLElement|undefined,point={x:0,y:0},lit:HTMLElement|undefined;
  const pointer=(event:PointerEvent)=>{
   if(event.pointerType==='touch'||!moving())return;
   const target=(event.target as Element).closest<HTMLElement>('.wb-command-dialog,.wb-context-panel,.wb-command-launcher,.wb-context-target');if(!target)return;
   pointerTarget=(event.target as Element).closest<HTMLElement>('[data-command],[data-menu-action]')??target;point={x:event.clientX,y:event.clientY};
   if(pointerFrame)return;pointerFrame=requestAnimationFrame(()=>{pointerFrame=0;const node=pointerTarget;if(!node||!moving())return;const r=node.getBoundingClientRect(),x=String(Math.round(clamp((point.x-r.left)/r.width*2-1,-1,1)*100)/100),y=String(Math.round(clamp((point.y-r.top)/r.height*2-1,-1,1)*100)/100);if(lit&&lit!==node){lit.style.removeProperty('--wb-mx');lit.style.removeProperty('--wb-my');}lit=node;if(node.style.getPropertyValue('--wb-mx')!==x)node.style.setProperty('--wb-mx',x);if(node.style.getPropertyValue('--wb-my')!==y)node.style.setProperty('--wb-my',y);});
  };
  root.addEventListener('pointermove',pointer,{signal:life.signal,passive:true});
  resetPointer=()=>{cancelAnimationFrame(pointerFrame);pointerFrame=0;if(lit){lit.style.removeProperty('--wb-mx');lit.style.removeProperty('--wb-my');lit=undefined;}};
  root.addEventListener('pointerleave',resetPointer,{signal:life.signal});
  const preferences=new MutationObserver(()=>{if(!moving())stop();syncFloats();});preferences.observe(root,{attributes:true,attributeFilter:['data-wb-paused','data-wb-reduced','data-wb-visible','data-wb-open']});
  viewport.addEventListener('scroll',scheduleDraw,{signal:life.signal,passive:true});
  viewport.addEventListener('transitionrun',event=>{if((event.target as Element).closest('[data-command],[data-menu-action]'))follow();},{signal:life.signal});
  viewport.addEventListener('transitionend',event=>{if((event.target as Element).closest('[data-command],[data-menu-action]'))scheduleDraw();},{signal:life.signal});
  window.addEventListener('resize',()=>{if(!animations.size)contentHeight=restingExtent(items()).height;scheduleDraw();},{signal:life.signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();syncFloats();},{signal:life.signal});
  life.cleanup(()=>{stop();floats.forEach(a=>a.cancel());floats.clear();preferences.disconnect();viewport.querySelector(':scope>.wb-scene-map')?.remove();});
 }
 if(drag){
  let down=false,startX=0,startScroll=0,lastX=0,lastTime=0,velocity=0,pointerId=0;
  cancelDrag=()=>{if(dragged)suppressUntil=performance.now()+350;down=false;dragged=false;velocity=0;viewport.dataset.wbDragging='false';if(viewport.hasPointerCapture(pointerId))viewport.releasePointerCapture(pointerId);};
  viewport.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;suppressUntil=0;if(viewport.scrollWidth<=viewport.clientWidth+1)return;stop();suppressUntil=0;down=true;dragged=false;startX=lastX=e.clientX;startScroll=viewport.scrollLeft;lastTime=performance.now();pointerId=e.pointerId;},{signal:life.signal});
  viewport.addEventListener('pointermove',e=>{if(!down)return;if(!dragged&&Math.abs(e.clientX-startX)>6){dragged=true;viewport.setPointerCapture(pointerId);viewport.dataset.wbDragging='true';}if(!dragged)return;e.preventDefault();e.stopImmediatePropagation();const now=performance.now();velocity=clamp((lastX-e.clientX)/Math.max(1,now-lastTime),-1.8,1.8);lastTime=now;lastX=e.clientX;viewport.scrollLeft=startScroll-(e.clientX-startX);},{signal:life.signal,capture:true});
  const release=()=>{if(!down)return;const moved=dragged;down=false;dragged=false;viewport.dataset.wbDragging='false';if(!moved)return;suppressUntil=performance.now()+350;if(viewport.hasPointerCapture(pointerId))viewport.releasePointerCapture(pointerId);let then=performance.now();const tick=(now:number)=>{frame=0;if(!moving()||root.dataset.wbOpen!=='true'||Math.abs(velocity)<.02)return;const dt=Math.min(32,now-then);then=now;const old=viewport.scrollLeft;viewport.scrollLeft+=velocity*dt;velocity*=Math.pow(.91,dt/16);if(Math.abs(viewport.scrollLeft-old)>.1)frame=requestAnimationFrame(tick)};if(moving())frame=requestAnimationFrame(tick);};
  viewport.addEventListener('pointerup',release,{signal:life.signal});viewport.addEventListener('pointercancel',()=>{down=false;dragged=false;viewport.dataset.wbDragging='false';stop();},{signal:life.signal});
  viewport.addEventListener('click',e=>{if(performance.now()<suppressUntil){suppressUntil=0;e.preventDefault();e.stopImmediatePropagation();}},{signal:life.signal,capture:true});
 }
 if(dial){
  const surface=viewport.closest<HTMLElement>('.wb-command-frame,.wb-context-panel')!;
  dialButton=document.createElement('button');dialButton.type='button';dialButton.className='wb-scene-dial';dialButton.innerHTML='<span aria-hidden="true">回して選択</span><strong></strong><i aria-hidden="true"></i>';surface.append(dialButton);
  let turning=false,turned=false,start=0,startIndex=0,dialPointer=-1;
  const releaseDial=()=>{turning=false;if(dialButton?.hasPointerCapture(dialPointer))dialButton.releasePointerCapture(dialPointer);dialPointer=-1;};
  const previousCancel=cancelDrag;cancelDrag=()=>{previousCancel();releaseDial();turned=false;};
  const choose=(wanted:number,direction=1)=>{const all=items();if(!all.length)return;for(let n=0;n<all.length;n++){const i=((wanted+n*direction)%all.length+all.length)%all.length;if(all[i].getAttribute('aria-disabled')!=='true'){onSelect?.(i);break}}};
  dialButton.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow')){e.preventDefault();e.stopPropagation();const d=e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1;choose(items().indexOf(focus!)+d,d);}else if(e.key==='Enter'){e.preventDefault();e.stopPropagation();focus?.click();}},{signal:life.signal});
  dialButton.addEventListener('click',e=>{e.stopPropagation();if(turned){turned=false;return;}choose(items().indexOf(focus!)+1);},{signal:life.signal});
  dialButton.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=dialButton!.getBoundingClientRect();start=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);startIndex=Math.max(0,items().indexOf(focus!));turning=true;turned=false;dialPointer=e.pointerId;dialButton!.setPointerCapture(e.pointerId);},{signal:life.signal});
  dialButton.addEventListener('pointermove',e=>{if(!turning)return;const r=dialButton!.getBoundingClientRect(),angle=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);let delta=angle-start;if(delta>Math.PI)delta-=Math.PI*2;if(delta< -Math.PI)delta+=Math.PI*2;const steps=Math.round(delta/(Math.PI*2/Math.max(1,items().length)));if(steps){turned=true;choose(startIndex+steps,Math.sign(steps));}},{signal:life.signal});
  dialButton.addEventListener('pointerup',releaseDial,{signal:life.signal});dialButton.addEventListener('pointercancel',releaseDial,{signal:life.signal});
  life.cleanup(()=>dialButton?.remove());
 }
 if(readout){reading=document.createElement('div');reading.className='wb-scene-readout';reading.setAttribute('aria-hidden','true');reading.innerHTML='<strong></strong><span></span>';viewport.closest('.wb-command-frame,.wb-context-panel')!.append(reading);life.cleanup(()=>reading?.remove());}
 return{
  select,capture,arrange,
  beginEntry(){if(enabled)root.dataset.wbInitializing='true';},
  readyEntry(){if(enabled){viewport.getBoundingClientRect();delete root.dataset.wbInitializing;}},
  enter(origin?:{x:number;y:number}){if(!enabled)return;const r=viewport.getBoundingClientRect();if(origin){viewport.style.setProperty('--wb-origin-x',`${origin.x-r.left}px`);viewport.style.setProperty('--wb-origin-y',`${origin.y-r.top}px`);}arrange({boxes:new Map(),depth},depth,true);},
  stop,
  name(label:string,description?:string){return enabled?` aria-label="${escape(label+(description?' '+description:''))}"`:'';},
  text(label:string){const units=segmenter?[...segmenter.segment(label)].map(x=>x.segment):Array.from(label);return letters?units.map((c,i)=>`<span class="wb-letter" aria-hidden="true" style="--wb-letter-index:${i}">${escape(c)}</span>`).join(''):escape(label);},
 };
}
