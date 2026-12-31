// One beat swaps all four roles. Angles in radians, distances in stage units.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const TAU = Math.PI * 2;
const beat = 1.2;
const colors = ['#8be5ca', '#ff956e', '#ffda7a', '#b9a7ff'];
const mod = (v, n = 1) => (v % n + n) % n;
const mix = (a,b,t) => a + (b-a)*t;
function ease(t) {
  t = Math.max(0,Math.min(t,1));
  return t*t*(3-2*t);
}
function pulse(t, center, width) {
  return Math.exp(-((mod(t-center+.5)-.5)**2)/(width*width));
}
function pose(t) {
  const x = 160 + 29*Math.sin(TAU*t/4);
  const lean = 6*Math.cos(TAU*t/4) + 4*Math.sin(TAU*(t-.18));
  const y = 130 + 2*Math.cos(2*TAU*t) + 3*pulse(t,.51,.07);
  const head = [x+lean,y];
  // Each palm dips under the catch, then rises before release.
  const left = [head[0]-64 + 6*pulse(t,.12,.11),
    y+23 + 10*pulse(t,.72,.085) - 16*pulse(t,.16,.10)];
  const right = [head[0]+64 - 5*pulse(t,.32,.12),
    y+23 + 10*pulse(t,.87,.09) - 21*pulse(t,.35,.105)];
  return {x,head,left,right};
}
function arc(a,b,t,lift) {
  return [mix(a[0],b[0],t),mix(a[1],b[1],t)-4*lift*t*(1-t)];
}
// Follow one ball for four beats, starting in the screen-left palm.
function ball(time,id) {
  const t = mod(time-id,4);
  const start = time-t;
  const at = u => pose(start+u);
  const {head,left,right} = pose(time);
  if (t < .12) return left;
  if (t < .39) {
    const [x,y] = at(.39).head;
    return arc(at(.12).left,[x-28,y],(t-.12)/.27,10);
  }
  if (t < .65) {
    const u = (t-.39)/.26;
    return [head[0]-28*(1-u)**1.3,head[1]-2*Math.sin(Math.PI*u)];
  }
  if (t < 1.39) return head;
  if (t < 1.82) {
    const u = (t-1.39)/.43;
    const end = at(1.82);
    const [,y] = arc(at(1.39).head,end.right,u,22);
    return [head[0]+(end.right[0]-end.head[0])*u,y];
  }
  if (t < 2.32) return right;
  if (t < 3.65) return arc(at(2.32).right,at(3.65).left,(t-2.32)/1.33,100);
  return left;
}
function line(points,width=6,color='#f4f1e9') {
  ctx.beginPath();
  for (const [x,y] of points) ctx.lineTo(x,y);
  ctx.lineWidth=width;
  ctx.strokeStyle=color;
  ctx.stroke();
}
function oval(x,y,w,h,color) {
  ctx.beginPath();
  ctx.ellipse(x,y,w,h,0,0,TAU);
  ctx.fillStyle=color;
  ctx.fill();
}
function draw(t) {
  ctx.setTransform(3,0,0,3,0,0);
  ctx.fillStyle='#101217';
  ctx.fillRect(0,0,320,320);
  ctx.lineCap=ctx.lineJoin='round';
  const {x,head:[hx,hy],left,right} = pose(t);
  const hip = [x,hy+70];
  const shoulder = [mix(x,hx,.77),hy+26];
  oval(160,256,89,4,'#1c2028');
  for (const side of [-1,1]) {
    // Alternate stepping feet. The planted one stays pinned in world space.
    const u = mod(t+(side === 1 ? .5 : 0));
    const last = t-u;
    const from = pose(last-.25).x;
    const to = pose(last+.75).x;
    const foot = mix(from,to,ease(u*2))+side*18;
    const lift = u<.5 ? 11*Math.sin(TAU*u)**2 : 0;
    const knee = [mix(x,foot,.55)+side*6+(to-from)*lift*.02,hy+96-lift*.6];
    line([hip,knee,[foot,251-lift],[foot+side*8,251-lift]],6.5);
  }
  line([hip,shoulder,[hx,hy+10]],7);
  for(const side of [-1,1]) {
    const [bx,by]=side<0?left:right;
    const palm=by+17;
    const elbow=[hx+side*(32+(palm-hy-40)*.2),hy+57+(palm-hy-40)*.48];
    line([shoulder,elbow,[bx-side*7,palm-1],[bx+side*6,palm]],6);
  }
  for(let id=0;id<4;id++) {
    const [bx,by] = ball(t,id);
    oval(bx,by,14,14,colors[id]);
    // The eyes travel a short way with the outgoing head before blinking out.
    const age = mod(t-id,4);
    if(age>.49 && age<1.48) {
      const blink=ease((age-.49)/.08)*ease((1.48-age)/.11);
      const gaze=2.25*Math.sin(TAU*(age-.55));
      for(const dx of [-4,4]) oval(bx+dx+gaze,by,1.5,2.45*blink,'#161821');
    }
  }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let frame, previous, time=0;
function tick(now) {
  if(previous!==undefined) time+=(now-previous)/(beat*1000);
  previous=now;
  draw(time);
  frame=requestAnimationFrame(tick);
}
function run() {
  cancelAnimationFrame(frame);
  previous=undefined;
  draw(reduced.matches?0:time);
  if(!document.hidden&&!reduced.matches) frame=requestAnimationFrame(tick);
}
document.addEventListener('visibilitychange',run);
reduced.addEventListener('change',run);
run();
