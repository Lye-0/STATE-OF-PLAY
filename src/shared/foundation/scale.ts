import {bounds, clampStep, type Core} from './core.ts';

// The visible ticks are a normalized ruler. The native range always uses real units.
const instruments = new Set([
 'balance-stepper','bookend-counter','column-stepper','knurled-stepper','meter-box-stepper',
 'open-jaw-number','pressed-number','roller-counter','split-digit-stepper','tally-stepper',
 'wedged-stepper','folded-tally-number','console-counter-number','ribbon-count-number',
 'spool-count-number','stitched-count-number','stone-block-number','lgc-numbers-lens',
]);

export function mountScale(c:Core, commit:(value:number)=>void) {
 if(!instruments.has(c.config.id))return;
 const radial=['balance-stepper','roller-counter'].includes(c.config.id);
 const matrix=['pressed-number','split-digit-stepper'].includes(c.config.id);
 const scale=document.createElement('div');
 scale.className='ff-scale';
 scale.dataset.instrument=radial?'dial':matrix?'matrix':'linear';
 const ticks=Array.from({length:25},(_,i)=>{
  const tick=document.createElement('i');
  tick.style.setProperty('--n',String(i));
  tick.style.setProperty('--height',String(1-Math.abs(i-12)/12));
  scale.append(tick);
  return tick;
 });
 const range=document.createElement('input');
 range.type='range';
 if(radial||matrix){
  // The native range supplies keyboard and AT semantics. Map the pointer to the
  // actual shape, retaining capture across the gaps between cells.
  const contrast=matchMedia('(forced-colors: active)');
  let active:number|null=null;
  const point=(event:PointerEvent)=>{
   const box=range.getBoundingClientRect();
   const x=(event.clientX-box.left)/box.width;
   const y=(event.clientY-box.top)/box.height;
   const clamp=(v:number)=>Math.max(0,Math.min(4,Math.floor(v*5)));
   const angle=Math.atan2(x-.5,.5-y)*180/Math.PI;
   const ratio=matrix?(clamp(y)*5+clamp(x))/24:Math.min(1,Math.max(0,(angle+135)/270));
   const [min,max,step]=bounds(c.options);
   const value=clampStep(min+(max-min)*ratio,min,max,step);
   if(value!==c.data)commit(value);
  };
  c.on(range,'pointerdown',event=>{
   const e=event as PointerEvent;
   if(range.disabled||contrast.matches||active!==null||e.button!==0)return;
   e.preventDefault();range.focus({preventScroll:true});
   active=e.pointerId;range.setPointerCapture(active);point(e);
  });
  c.on(range,'pointermove',event=>{
   const e=event as PointerEvent;
   if(!range.disabled&&active===e.pointerId)point(e);
  });
  c.on(range,'lostpointercapture',()=>{active=null;});
 }
 scale.append(range);
 c.root.querySelector('.ff-stepper')!.after(scale);
 c.on(range,'input',()=>commit(range.valueAsNumber));
 c.cleanup(()=>scale.remove());
 return ()=>{
  const o=c.options,[min,max,step]=bounds(o);
  range.min=String(min);range.max=String(max);range.step=String(step);
  range.disabled=!!o.disabled||!!o.readOnly||min===max;
  range.setAttribute('aria-label',(o.label??'数値')+' をスライドで調整');
  range.value=String(c.data??min);
  range.setAttribute('aria-valuetext',c.data===null?'未設定':String(c.data)+(o.unit??''));
  const position=(Number(c.data??min)-min)/(max-min||1)*24;
  scale.style.setProperty('--angle',String(position*11.25-135)+'deg');
  scale.style.setProperty('--position',position/24*100+'%');
  ticks.forEach((tick,i)=>{
   if(matrix){
    const target=clampStep(min+(max-min)*i/24,min,max,step);
    tick.textContent=c.config.id==='split-digit-stepper'&&String(target).length<=4?String(target):'';
    tick.setAttribute('aria-hidden','true');
   }
   tick.classList.toggle('lit',c.data!==null&&i<=position);
   tick.classList.toggle('needle',c.data!==null&&i===Math.round(position));
   tick.style.setProperty('--near',String(Math.max(0,1-Math.abs(i-position)/5)));
  });
 };
}
