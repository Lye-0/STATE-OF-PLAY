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
// The torso tips first. Only then does the free foot reach for the floor.
// A smaller, late counter-lean settles the weight over the new stance.
function pose(t) {
  const u = mod(t,2), side = mod(t,4)<2 ? 1 : -1;
  const ramp = (from,to) => ease((u-from)/(to-from));
  const tip = side*(ramp(.36,.82)-1.24*ramp(.87,1.34)+.24*ramp(1.34,1.82));
  const x = 160+side*(-25+14*ramp(0,.56)+31*ramp(.48,1.09)
    +12*ramp(1,1.38)-7*ramp(1.38,2));
  const sink = 8*pulse(u,.99,.115) + 4*pulse(u,.34,.10);
  const angle = tip*.59 + side*.08*Math.sin(Math.PI*u);
  const hip = [x,196+sink];
  const shoulder = [x+44*Math.sin(angle),hip[1]-44*Math.cos(angle)];
  const [sx,sy] = shoulder;
  // A small nod under the incoming ball, independent of the hand positions.
  const head = [sx+19*Math.sin(angle),sy-26+3*pulse(t,.55,.09)];
  const left = [sx-62+6*pulse(t,.14,.10)+7*tip,
    sy-4-28*tip+9*pulse(t,.71,.095)-16*pulse(t,.19,.10)];
  const right = [sx+62-5*pulse(t,.28,.12)+7*tip,
    sy-4+28*tip+9*pulse(t,.88,.09)-21*pulse(t,.32,.105)];
  return {hip,shoulder,head,left,right,tip};
}
function arc(a,b,t,lift) {
  return [mix(a[0],b[0],t),mix(a[1],b[1],t)-4*lift*t*(1-t)];
}
// Follow one ball for four beats, starting in the screen-left palm.
const nod = 26-Math.sqrt(26**2-14**2);
function ball(time,id) {
  const t = mod(time-id,4);
  const start = time-t;
  const at = u => pose(start+u);
  const {head,left,right} = pose(time);
  // At impact the two rims touch directly above the neck. Neither ball
  // traverses a diameter after contact. The face changes hands at the tap.
  if (t < .15) return left;
  if (t < .39) {
    const [x,y] = at(.39).head;
    return arc(at(.15).left,[x-14,y+nod],(t-.15)/.24,12);
  }
  if (t < 1.39) {
    const settle = ease((t-.39)/.24);
    const lift = ease((t-1.13)/.26);
    // Keep the centre on a circular neck pivot as the shoulders catch up.
    const offset = 14*(settle+lift-1);
    return [head[0]+offset,head[1]+26-Math.sqrt(26**2-offset**2)];
  }
  if (t < 1.82) {
    const [x,y] = at(1.39).head;
    return arc([x+14,y+nod],at(1.82).right,(t-1.39)/.43,24);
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
// Planted feet stay fixed in world space. The opposite foot mirrors at +2.
const steps = [
  [.62,.35,40,17], [1.15,.17,19,7],
  [1.67,.31,-12,6], [2.28,.29,-22,10], [2.98,.16,-25,12],
];
function draw(t) {
  ctx.setTransform(3,0,0,3,0,0);
  ctx.fillStyle='#101217';
  ctx.fillRect(0,0,320,320);
  ctx.lineCap=ctx.lineJoin='round';
  const {hip,shoulder,head:[hx,hy],left,right,tip} = pose(t);
  const [x,y] = hip;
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
    // Solve the knee from the planted ankle, rather than stretching the shin.
    const dx = foot-x, dy = 251-lift-y;
    const length = Math.hypot(dx,dy);
    const slack = 29**2 - length**2/4;
    const bend = side*Math.sqrt((slack + Math.hypot(slack,32))/2);
    const knee = [x+dx/2+bend*dy/length,y+dy/2-bend*dx/length];
    line([hip,knee,[foot,251-lift],[foot+side*8,251-lift*.78]],6.5);
  }
  const phase = mod(t-.39+.5)-.5;
  const reach = 14*(ease((phase+.26)/.26)-ease(phase/.24));
  // Pivot across the contact point while the old head rolls off.
  const switchSide = 2*ease((phase+.115)/.23)-1;
  line([hip,shoulder,[hx-reach*switchSide,hy+nod+6*Math.abs(switchSide)]],7);
  for(const side of [-1,1]) {
    const [bx,by]=side<0?left:right;
    const palm=by+17;
    const [sx,sy]=shoulder;
    const elbow=[mix(sx,bx,.5)-side*8, mix(sy,palm,.5)+24-13*side*tip];
    line([shoulder,elbow,[bx-side*7,palm-1],[bx+side*6,palm]],6);
  }
  for(let id=0;id<4;id++) {
    const [bx,by] = ball(t,id);
    oval(bx,by,14,14,colors[id]);
    // Blink at impact and look towards the next catch.
    const age = mod(t-id,4);
    if(age>.39 && age<1.39) {
      const blink=ease((age-.39)/.065)*ease((1.39-age)/.065);
      const gaze=1.7*tip + 1.1*Math.sin(TAU*(age-.55));
      for(const dx of [-4,4]) oval(bx+dx+gaze,by+dx*(bx-shoulder[0])/30,1.5,2.45*blink,'#161821');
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
