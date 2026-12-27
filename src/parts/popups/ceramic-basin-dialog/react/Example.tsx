import React,{useState,useId} from 'react';
import CeramicBasinDialog from './CeramicBasinDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <CeramicBasinDialog title="器に色をのせる" description="光の当たり方で変わる、釉薬の表情。" kicker="KILN" triggerLabel="釉薬を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="この色を使う" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i></div><fieldset className="pp-options"><legend>仕上げ</legend><label><input type="radio" data-popup-radio-group="selection" value="白磁" defaultChecked/><span>白磁</span></label><label><input type="radio" data-popup-radio-group="selection" value="青磁"/><span>青磁</span></label><label><input type="radio" data-popup-radio-group="selection" value="飴釉"/><span>飴釉</span></label></fieldset>
  </CeramicBasinDialog>;
}
