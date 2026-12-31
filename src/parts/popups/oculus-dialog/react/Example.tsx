import React,{useState,useId} from 'react';
import OculusDialog from './OculusDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <OculusDialog title="月の観測" description="見たい月の形を選んでください。" kicker="MOON" triggerLabel="月齢を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="選択を確定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i></div><fieldset className="pp-options"><legend>月齢</legend><label><input type="radio" data-popup-radio-group="selection" value="三日月" defaultChecked/><span>三日月</span></label><label><input type="radio" data-popup-radio-group="selection" value="半月"/><span>半月</span></label><label><input type="radio" data-popup-radio-group="selection" value="満月"/><span>満月</span></label></fieldset>
  </OculusDialog>;
}
