import React,{useState,useId} from 'react';
import CanvasPocketDialog from './CanvasPocketDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <CanvasPocketDialog title="森へ出かける" description="半日の散策に必要な道具を選んでください。" kicker="FIELD" triggerLabel="荷物を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="準備を終える" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i><i></i><i></i></div><fieldset className="pp-options"><legend>装備</legend><label><input type="checkbox" value="水筒"/><span>水筒</span></label><label><input type="checkbox" value="地図"/><span>地図</span></label><label><input type="checkbox" value="雨具"/><span>雨具</span></label></fieldset>
  </CanvasPocketDialog>;
}
