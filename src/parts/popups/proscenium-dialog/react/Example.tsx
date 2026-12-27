import React,{useState,useId} from 'react';
import ProsceniumDialog from './ProsceniumDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <ProsceniumDialog title="夜の演奏会" description="座席の区分を選んでください。" kicker="STAGE" triggerLabel="公演を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="座席区分を確定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i><i></i><i></i></div><fieldset className="pp-options"><legend>座席</legend><label><input type="radio" data-popup-radio-group="selection" value="一階席" defaultChecked/><span>一階席</span></label><label><input type="radio" data-popup-radio-group="selection" value="二階席"/><span>二階席</span></label><label><input type="radio" data-popup-radio-group="selection" value="バルコニー"/><span>バルコニー</span></label></fieldset>
  </ProsceniumDialog>;
}
