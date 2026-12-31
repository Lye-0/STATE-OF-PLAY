import {q, syncHeading, type Core} from './core.ts';

/** Suspend the existing animations so a returning loader keeps its phase. */
export function connectLoader(c: Core, onMotion?: (running:boolean)=>void) {
  const {root}=c;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=true;
  const syncMotion=()=>{
    const running=!c.dead && visible && !document.hidden && !c.options.paused && !media.matches;
    root.dataset.motionRunning=String(running);
    onMotion?.(running);
  };
  const observer=typeof IntersectionObserver==='undefined' ? null : new IntersectionObserver(entries=>{
    visible=entries[entries.length-1]?.isIntersecting ?? true;
    syncMotion();
  });
  observer?.observe(root);
  c.on(document,'visibilitychange',syncMotion);
  c.on(media,'change',syncMotion);
  const label=q(root,'[data-loader-label]');
  c.sync=()=>{
    syncHeading(c);
    const text=c.options.content??'読み込み中…';
    if(label.textContent!==text)label.textContent=text;
    if(label.classList.contains('ff-loader-label'))root.setAttribute('aria-busy',String(!c.options.paused));
    syncMotion();
  };
  c.cleanup(()=>{observer?.disconnect();root.dataset.motionRunning='false';});
  c.sync('initial');
  return c;
}
