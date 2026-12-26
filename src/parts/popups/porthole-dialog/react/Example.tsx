import React,{useState,useId} from 'react';
import PortholeDialog from './PortholeDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <PortholeDialog title="島を巡る旅" description="海の上で過ごす時間を選びます。" kicker="VOYAGE" triggerLabel="航路を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M69 59H174M99 54L120 20V54ZM126 53V11L154 53ZM28 70q22 -12 45 0t45 0t45 0t45 0M28 80q22 -12 45 0t45 0t45 0t45 0M28 90q22 -12 45 0t45 0t45 0t45 0M28 100q22 -12 45 0t45 0t45 0t45 0M28 110q22 -12 45 0t45 0t45 0t45 0" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>コース</legend><label><input type="radio" data-popup-radio-group="selection" value="湾内30分" defaultChecked/><span>湾内30分</span></label><label><input type="radio" data-popup-radio-group="selection" value="灯台60分"/><span>灯台60分</span></label><label><input type="radio" data-popup-radio-group="selection" value="群島90分"/><span>群島90分</span></label></fieldset>
  </PortholeDialog>;
}
