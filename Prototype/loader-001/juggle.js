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
// A stumble every other beat, mirrored when turning back.
function stumble(t) {
  const u = mod(t,2);
  const direction = mod(t,4)<2 ? 1 : -1;
  const bump = (center,width) => Math.cos(Math.min(1,Math.abs(u-center)/width)*Math.PI/2)**2;
  return {
    tip: direction*(bump(.74,.47)-.51*bump(1.18,.27)+.20*bump(1.45,.17)),
    sink: bump(.98,.19)+.5*bump(1.34,.15),
  };
}
function pose(t) {
  const {tip,sink} = stumble(t);
  const x = 160 + 29*Math.sin(TAU*t/4);
  const lean = 19*tip + 6*Math.cos(TAU*t/4) + 4*Math.sin(TAU*(t-.18));
  const y = 130 + 7*sink + 2*Math.cos(2*TAU*t) + 4*pulse(t,.49,.053);
  const head = [x+lean,y];
  // Each palm dips under the catch, then rises before release.
  const left = [head[0]-64 + 6*pulse(t,.20,.11),
    y+23 - 10*tip + 10*pulse(t,.72,.085) - 16*pulse(t,.23,.10)];
  const right = [head[0]+64 - 5*pulse(t,.28,.12),
    y+23 + 10*tip + 10*pulse(t,.87,.09) - 21*pulse(t,.31,.105)];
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
  if (t < .20) return left;
  if (t < .39) {
    const [x,y] = at(.39).head;
    return arc(at(.20).left,[x-28,y],(t-.20)/.19,7);
  }
  // Seat the incoming ball in 120 ms. The old head takes the impulse.
  if (t < .49) {
    const u = (t-.39)/.10;
    return [head[0]-28*(1-u)*(1-.5*u*u),head[1]-3*Math.sin(Math.PI*u)];
  }
  if (t < 1.39) return head;
  if (t < 1.82) {
    const u = (t-1.39)/.43;
    const end = at(1.82);
    const [,y] = arc(at(1.39).head,end.right,u,25);
    return [head[0]+(end.right[0]-end.head[0])*(1-(1-u)**2.65),y];
  }
  if (t < 2.28) return right;
  if (t < 3.65) return arc(at(2.28).right,at(3.65).left,(t-2.28)/1.37,100);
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
// Start, duration (beats), displacement and lift. The strides close the loop.
const steps = [
  [0,.37,34,11], [.60,.34,26,18],
  [1.63,.36,-20,9], [2.36,.22,-24,10], [2.97,.31,-16,15],
];
function draw(t) {
  const {sink} = stumble(t);
  ctx.setTransform(3,0,0,3,0,0);
  ctx.fillStyle='#101217';
  ctx.fillRect(0,0,320,320);
  ctx.lineCap=ctx.lineJoin='round';
  const {x,head:[hx,hy],left,right} = pose(t);
  const hip = [x,hy+70];
  const shoulder = [mix(x,hx,.77),hy+26];
  oval(160,256,89,4,'#1c2028');
  for (const side of [-1,1]) {
    // Reach out, plant, then bring the trailing foot in with a quick hop.
    const u = mod(t+(side===1 ? 0 : 2),4);
    let foot = -8, lift = 0;
    for (const [start, duration, distance, height] of steps) {
      const f = ease((u-start)/duration);
      foot += distance*f;
      lift += height*4*f*(1-f);
    }
    foot = 160 + side*foot;
    const knee = [mix(x,foot,.52)+side*(6+lift*.35+sink*5),hy+96-lift*.55];
    line([hip,knee,[foot,251-lift],[foot+side*8,251-lift*.78]],6.5);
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
    if(age>.449 && age<1.425) {
      const blink=ease((age-.449)/.045)*ease((1.425-age)/.055);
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
