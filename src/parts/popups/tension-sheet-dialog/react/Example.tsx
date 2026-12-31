import React,{useState,useId} from 'react';
import TensionSheetDialog from './TensionSheetDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <TensionSheetDialog title="音の重なり" description="波の細かさを選んでください。" kicker="WAVE" triggerLabel="波形を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="周期を確定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><fieldset className="pp-options"><legend>周期</legend><label><input type="radio" data-popup-radio-group="selection" value="長い" defaultChecked/><span>長い</span></label><label><input type="radio" data-popup-radio-group="selection" value="標準"/><span>標準</span></label><label><input type="radio" data-popup-radio-group="selection" value="短い"/><span>短い</span></label></fieldset>
  </TensionSheetDialog>;
}
