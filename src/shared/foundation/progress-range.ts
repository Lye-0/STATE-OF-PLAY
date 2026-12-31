import type {FoundationOptions} from './core.ts';

/** Native progress has a zero-based range. Visible percentages use the configured min/max. */
export function progressRange(o:FoundationOptions):[number,number] {
  const min=Number.isFinite(o.min)?o.min!:0;
  const proposed=Number.isFinite(o.max)?o.max!:100;
  const max=proposed>min?proposed:min+1;
  return Number.isFinite(max-min)&&max>min ? [min,max] : [0,100];
}
export function progressFraction(value:unknown,o:FoundationOptions):number {
  const [min,max]=progressRange(o),n=typeof value==='number'&&Number.isFinite(value)?value:min;
  return Math.max(0,Math.min(1,(n-min)/(max-min)));
}

/** Only a completed range may display 100%, even at 99.99%. */
export function progressPercent(fraction:number):number {
  return fraction>=1 ? 100 : Math.min(99,Math.round(fraction*100));
}
