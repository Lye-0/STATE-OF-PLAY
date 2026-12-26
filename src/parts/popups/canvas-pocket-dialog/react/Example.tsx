import React,{useState,useId} from 'react';
import CanvasPocketDialog from './CanvasPocketDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <CanvasPocketDialog title="森へ出かける" description="半日の散策に必要な道具を選んでください。" kicker="FIELD" triggerLabel="荷物を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M0 102L82 15L146 102M114 62L148 30L240 109M54 45L85 32L94 50L103 39M185 24a13 13 0 1 1 26 0a13 13 0 1 1 -26 0M0 110H240" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>装備</legend><label><input type="checkbox" value="水筒"/><span>水筒</span></label><label><input type="checkbox" value="地図"/><span>地図</span></label><label><input type="checkbox" value="雨具"/><span>雨具</span></label></fieldset>
  </CanvasPocketDialog>;
}
