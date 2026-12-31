import {createCore, escape, heading, type FoundationConfig, type FoundationOptions} from '../../../shared/foundation/core.ts';
import {connectLoader} from '../../../shared/foundation/loader-motion.ts';

const TAU = Math.PI * 2;
const beat = 1.2;
type Point = [number, number];
const mod = (v:number, n = 1) => (v % n + n) % n;
const mix = (a:number,b:number,t:number) => a + (b-a)*t;
function ease(t:number) {
  t = Math.max(0,Math.min(t,1));
  return t*t*(3-2*t);
}
function pulse(t:number, center:number, width:number) {
  return Math.exp(-((mod(t-center+.5)-.5)**2)/(width*width));
}
// The torso tips first. Only then does the free foot reach for the floor.
// A smaller, late counter-lean settles the weight over the new stance.
function pose(t:number) {
  const u = mod(t,2), side = mod(t,4)<2 ? 1 : -1;
  const ramp = (from:number,to:number) => ease((u-from)/(to-from));
  const tip = side*(ramp(.36,.82)-1.24*ramp(.87,1.34)+.24*ramp(1.34,1.82));
  const x = 160+side*(-25+14*ramp(0,.56)+31*ramp(.48,1.09)
    +12*ramp(1,1.38)-7*ramp(1.38,2));
  const sink = 8*pulse(u,.99,.115) + 4*pulse(u,.34,.10);
  const angle = tip*.59 + side*.08*Math.sin(Math.PI*u);
  const hip:Point = [x,196+sink];
  const shoulder:Point = [x+44*Math.sin(angle),hip[1]-44*Math.cos(angle)];
  const [sx,sy] = shoulder;
  // The neck moves only with the torso, independent of the toss.
  const head:Point = [sx+19*Math.sin(angle),sy-26];
  const left:Point = [sx-62+6*pulse(t,.14,.10)+7*tip,
    sy-4-28*tip+9*pulse(t,.71,.095)-16*pulse(t,.19,.10)];
  const right:Point = [sx+62-5*pulse(t,.25,.12)+7*tip,
    sy-4+28*tip+9*pulse(t,.88,.09)-21*pulse(t,.29,.105)];
  return {hip,shoulder,head,left,right,tip};
}
function arc(a:Point,b:Point,t:number,lift:number):Point {
  return [mix(a[0],b[0],t),mix(a[1],b[1],t)-4*lift*t*(1-t)];
}
// Follow one ball for four beats, starting in the screen-left palm.
const impact = .30;
const landing = .45;
const contactX = Math.sqrt(28**2-6**2);
function ball(time:number,id:number):Point {
  const t = mod(time-id,4);
  const start = time-t;
  const at = (u:number) => pose(start+u);
  const {head,left,right} = pose(time);
  if (t < .15) return left;
  // A single curved approach ends exactly on the neck. The outgoing
  // ball leaves as soon as the incoming one touches its upper left rim.
  if (t < impact) {
    const [x,y] = at(impact).head;
    return arc(at(.15).left,[x-contactX,y-6],(t-.15)/(impact-.15),4);
  }
  if (t < landing) {
    const u = (t-impact)/(landing-impact);
    return [head[0]-contactX*(1-u)*(1-.8*u*u),head[1]-6*(1-u)-15*u*(1-u)];
  }
  if (t < 1+impact) return head;
  if (t < 1.82) {
    const u = (t-1-impact)/(.82-impact);
    const end = at(1.82);
    const [,y] = arc(at(1+impact).head,end.right,u,19);
    return [head[0]+(end.right[0]-end.head[0])*(1-(1-u)**2.32),y];
  }
  if (t < 2.25) return right;
  if (t < 3.65) return arc(at(2.25).right,at(3.65).left,(t-2.25)/1.40,100);
  return left;
}
// Planted feet stay fixed in world space. The opposite foot mirrors at +2.
const steps = [
  [.46,.22,23,10], [1.20,.21,33,10],
  [1.69,.27,-10,6], [2.20,.24,-19,8],
];

function leg(t:number,side:number,[x,y]:Point):Point[] {
  const u = mod(t+(side === 1 ? 0 : 2),4);
  let foot = -7, lift = 0;
  for (const [start, duration, distance, height] of steps) {
    const f = ease((u-start)/duration);
    foot += distance*f;
    lift += height*4*f*(1-f);
  }
  // The leading foot is already planted when the trailing heel comes up.
  // Lift the knee out to counterbalance the lean, then fold it back in.
  const rise = ease((u-2.69)/.22);
  const fall = ease((u-2.97)/.21);
  const balance = rise-fall;
  const tuck = ease((u-2.88)/.18);
  foot -= 27*fall;
  const dx = 160+side*foot-x, dy = 251-lift-y;
  const length = Math.hypot(dx,dy);
  const slack = 29**2 - length**2/4;
  const bend = side*Math.sqrt((slack + Math.hypot(slack,32))/2);
  const axis = Math.atan2(dx,dy);
  const flex = Math.atan2(bend,length/2);
  // Blend joint angles so the shin follows the thigh without a knee flip.
  const thigh = mix(axis+flex,side*(1.28-.24*tuck),balance);
  const shin = mix(axis-flex,side*(.48-.18*tuck),balance);
  const bone = mix(Math.hypot(length/2,bend),29,balance);
  const knee:Point = [x+bone*Math.sin(thigh),y+bone*Math.cos(thigh)];
  // The knee turns toward the viewer, foreshortening the shin.
  const projectedShin = bone*(1-.28*balance);
  const ankle:Point = [knee[0]+projectedShin*Math.sin(shin),knee[1]+projectedShin*Math.cos(shin)];
  // Angle the toes down as the leg swings out, still pointing outwards.
  const pitch = lift*.025 + balance*(.18+.06*tuck);
  const toe:Point = [ankle[0]+side*8*Math.cos(pitch),ankle[1]+8*Math.sin(pitch)];
  return [knee,ankle,toe];
}

function scene(t:number) {
  const {hip,shoulder,head:[hx,hy],left,right,tip}=pose(t);
  const limbs:Point[][]=[-1,1].map(side=>[hip,...leg(t,side,hip)]);
  const arms = [-1,1].map(side=>{
    const [bx,by]=side<0?left:right;
    const palm=by+17;
    const [sx,sy]=shoulder;
    const elbow:Point=[mix(sx,bx,.5)-side*8,mix(sy,palm,.5)+24-13*side*tip];
    return [shoulder,elbow,[bx-side*7,palm-1],[bx+side*6,palm]];
  });
  const paths=[...limbs,[hip,shoulder,[hx,hy+9]],...arms].map(points=>'M'+points.join(' L'));
  const age=mod(t-landing);
  const blink=ease(age/.065)*ease((1+impact-landing-age)/.065);
  const gaze=1.7*tip+1.1*Math.sin(TAU*(age+landing-.55));
  return {paths,balls:[0,1,2,3].map(id=>ball(t,id)),
    eyes:`translate(${hx+gaze} ${hy+(hx-shoulder[0])/30}) scale(1 ${blink})`};
}

export function renderLoader(options:FoundationOptions) {
  const {paths,balls,eyes}=scene(0);
  return heading(options)+`<svg aria-hidden="true" viewBox="0 0 320 320">
    <ellipse cx="160" cy="256" rx="89" ry="4" fill="#1c2028"/>
    <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      ${paths.map((d,i)=>`<path stroke-width="${[6.5,6.5,7,6,6][i]}" d="${d}"/>`).join('')}
    </g>
    ${balls.map((p,i)=>`<circle r="14" fill="var(--ball${i+1})" transform="translate(${p})"/>`).join('')}
    <g class="eyes" transform="${eyes}" fill="#161821" stroke="#f4f1e9" stroke-width=".45">
      <ellipse cx="-4" rx="1.5" ry="2.45"/><ellipse cx="4" rx="1.5" ry="2.45"/>
    </g>
  </svg><span class="ff-loader-label" data-loader-label role="status">${escape(options.content??'読み込み中…')}</span>`;
}

export function mountLoader(root:HTMLElement,config:FoundationConfig,options:FoundationOptions={}) {
  const core=createCore(root,config,options);
  if(!root.querySelector('[data-loader-label]'))root.innerHTML=renderLoader(core.options);
  const svg=root.querySelector('svg')!;
  const lines=svg.querySelectorAll('path');
  const circles=svg.querySelectorAll('circle');
  const face=svg.querySelector('.eyes')!;
  let frame:number|undefined, previous:number|undefined, time=0;
  function tick(now:number) {
    if(previous!==undefined)time=mod(time+(now-previous)/(beat*1000),4);
    previous=now;
    const {paths,balls,eyes}=scene(time);
    paths.forEach((d,i)=>lines[i].setAttribute('d',d));
    balls.forEach((point,i)=>circles[i].setAttribute('transform',`translate(${point})`));
    face.setAttribute('transform',eyes);
    frame=requestAnimationFrame(tick);
  }
  function motion(running:boolean) {
    if(running && frame===undefined)frame=requestAnimationFrame(tick);
    if(!running && frame!==undefined){
      cancelAnimationFrame(frame);
      frame=previous=undefined;
    }
  }
  core.cleanup(()=>motion(false));
  return connectLoader(core,motion);
}
