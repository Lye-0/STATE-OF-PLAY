import {bounds, type Core} from './core.ts';

// The visible ticks are a normalized ruler. The native range always uses real units.
const instruments = new Set([
 'balance-stepper','bookend-counter','column-stepper','knurled-stepper','meter-box-stepper',
 'open-jaw-number','pressed-number','roller-counter','split-digit-stepper','tally-stepper',
 'wedged-stepper','folded-tally-number','console-counter-number','ribbon-count-number',
 'spool-count-number','stitched-count-number','stone-block-number','lgc-numbers-lens',
]);

export function mountScale(c:Core, commit:(value:number)=>void) {
 if(!instruments.has(c.config.id))return;
 const scale=document.createElement('div');
 scale.className='ff-scale';
 const ticks=Array.from({length:25},(_,i)=>{
  const tick=document.createElement('i');
  tick.style.setProperty('--n',String(i));
  tick.style.setProperty('--height',String(1-Math.abs(i-12)/12));
  scale.append(tick);
  return tick;
 });
 const range=document.createElement('input');
 range.type='range';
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
  scale.style.setProperty('--position',position/24*100+'%');
  ticks.forEach((tick,i)=>{
   tick.classList.toggle('lit',c.data!==null&&i<=position);
   tick.classList.toggle('needle',c.data!==null&&i===Math.round(position));
   tick.style.setProperty('--near',String(Math.max(0,1-Math.abs(i-position)/5)));
  });
 };
}
