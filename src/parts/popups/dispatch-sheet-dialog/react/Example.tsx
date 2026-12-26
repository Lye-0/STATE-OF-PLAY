import React,{useState,useId} from 'react';
import DispatchSheetDialog from './DispatchSheetDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <DispatchSheetDialog title="荷物の発送" description="受け取り予定に合わせて便を選んでください。" kicker="EXPRESS" triggerLabel="配送便を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M150 10h70v100h-70zM158 18h54v84h-54zM161 84l18-33 15 23 6-11 9 21ZM113 58a32 32 0 1 1 64 0a32 32 0 1 1 -64 0M15 44q30 -22 60 0t60 0M15 53q30 -22 60 0t60 0M15 62q30 -22 60 0t60 0M15 71q30 -22 60 0t60 0M15 80q30 -22 60 0t60 0" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>発送方法</legend><label><input type="radio" data-popup-radio-group="selection" value="通常便" defaultChecked/><span>通常便</span></label><label><input type="radio" data-popup-radio-group="selection" value="速達便"/><span>速達便</span></label><label><input type="radio" data-popup-radio-group="selection" value="店頭受取"/><span>店頭受取</span></label></fieldset>
  </DispatchSheetDialog>;
}
