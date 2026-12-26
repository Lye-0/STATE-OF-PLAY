import React,{useState,useId} from 'react';
import RibbonHeadingDialog from './RibbonHeadingDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <RibbonHeadingDialog title="色のワークショップ" description="希望の時間帯を選んでください。" kicker="PASS" triggerLabel="参加枠を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <fieldset className="pp-options"><legend>開始時刻</legend><label><input type="radio" data-popup-radio-group="selection" value="10:00" defaultChecked/><span>10:00</span></label><label><input type="radio" data-popup-radio-group="selection" value="13:00"/><span>13:00</span></label><label><input type="radio" data-popup-radio-group="selection" value="16:00"/><span>16:00</span></label></fieldset>
  </RibbonHeadingDialog>;
}
