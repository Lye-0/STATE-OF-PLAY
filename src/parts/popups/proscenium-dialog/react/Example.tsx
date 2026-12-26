import React,{useState,useId} from 'react';
import ProsceniumDialog from './ProsceniumDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <ProsceniumDialog title="夜の演奏会" description="座席の区分を選んでください。" kicker="STAGE" triggerLabel="公演を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M36 8L195 110H135ZM72 8L170 110H110ZM168 8L102 110H42ZM204 8L77 110H17Z" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>座席</legend><label><input type="radio" data-popup-radio-group="selection" value="一階席" defaultChecked/><span>一階席</span></label><label><input type="radio" data-popup-radio-group="selection" value="二階席"/><span>二階席</span></label><label><input type="radio" data-popup-radio-group="selection" value="バルコニー"/><span>バルコニー</span></label></fieldset>
  </ProsceniumDialog>;
}
