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
  // The neck moves only with the torso, independent of the toss.
  const head = [sx+19*Math.sin(angle),sy-26];
  const left = [sx-62+6*pulse(t,.14,.10)+7*tip,
    sy-4-28*tip+9*pulse(t,.71,.095)-16*pulse(t,.19,.10)];
  const right = [sx+62-5*pulse(t,.25,.12)+7*tip,
    sy-4+28*tip+9*pulse(t,.88,.09)-21*pulse(t,.29,.105)];
  return {hip,shoulder,head,left,right,tip};
}
function arc(a,b,t,lift) {
  return [mix(a[0],b[0],t),mix(a[1],b[1],t)-4*lift*t*(1-t)];
}
// Follow one ball for four beats, starting in the screen-left palm.
const impact = .30;
const landing = .45;
const contactX = Math.sqrt(28**2-6**2);
function ball(time,id) {
  const t = mod(time-id,4);
  const start = time-t;
  const at = u => pose(start+u);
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
  [.46,.22,23,10], [1.20,.21,33,10],
  [1.69,.27,-10,6], [2.20,.24,-19,8],
];

function leg(t,side,[x,y]) {
  const u = mod(t+(side === 1 ? 0 : 2),4);
  let foot = -7, lift = 0;
  for (const [start, duration, distance, height] of steps) {
    const f = ease((u-start)/duration);
    foot += distance*f;
    lift += height*4*f*(1-f);
  }
  // The leading foot is already planted when the trailing heel comes up.
  // Reach back at the peak of the lean, then tuck in before touching down.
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
  const thigh = mix(axis+flex,side*(.73-.4*tuck),balance);
  const shin = mix(axis-flex,side*(1.81+.22*tuck),balance);
  const bone = mix(Math.hypot(length/2,bend),29,balance);
  const knee = [x+bone*Math.sin(thigh),y+bone*Math.cos(thigh)];
  const ankle = [knee[0]+bone*Math.sin(shin),knee[1]+bone*Math.cos(shin)];
  // Roll the trailing toe under the shin as the heel clears the floor.
  // In the air the sole stays nearly perpendicular to the lower leg.
  const clearance = Math.max(0,251-ankle[1]);
  const roll = ease(clearance/18);
  const pitch = mix(lift*.025, side*shin+.15, balance > 0 ? roll : 0);
  const toe = [ankle[0]+side*8*Math.cos(pitch),ankle[1]+8*Math.sin(pitch)];
  return [knee,ankle,toe];
}
function draw(t) {
  ctx.setTransform(3,0,0,3,0,0);
  ctx.fillStyle='#101217';
  ctx.fillRect(0,0,320,320);
  ctx.lineCap=ctx.lineJoin='round';
  const {hip,shoulder,head:[hx,hy],left,right,tip} = pose(t);
  oval(160,256,89,4,'#1c2028');
  for (const side of [-1,1]) line([hip,...leg(t,side,hip)],6.5);
  line([hip,shoulder,[hx,hy+9]],7);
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
    if(age>landing && age<1+impact) {
      const blink=ease((age-landing)/.065)*ease((1+impact-age)/.065);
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
