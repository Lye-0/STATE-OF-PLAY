import React,{useState,useId} from 'react';
import CeramicBasinDialog from './CeramicBasinDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <CeramicBasinDialog title="器に色をのせる" description="素焼きの器にかける釉薬を選んでください。" kicker="KILN" triggerLabel="釉薬を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M31 35Q120 6 209 35Q120 70 31 35Q40 102 120 102Q201 102 209 35M88 99V107H152V99M36 40Q120 85 204 40M40 40Q120 102 200 40M44 40Q120 122 196 40M49 40Q120 140 191 40M54 40Q120 153 186 40" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>仕上げ</legend><label><input type="radio" data-popup-radio-group="selection" value="白磁" defaultChecked/><span>白磁</span></label><label><input type="radio" data-popup-radio-group="selection" value="青磁"/><span>青磁</span></label><label><input type="radio" data-popup-radio-group="selection" value="飴釉"/><span>飴釉</span></label></fieldset>
  </CeramicBasinDialog>;
}
