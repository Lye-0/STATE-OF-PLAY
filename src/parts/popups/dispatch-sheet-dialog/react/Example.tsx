import React,{useState,useId} from 'react';
import DispatchSheetDialog from './DispatchSheetDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <DispatchSheetDialog title="荷物の発送" description="通常便は480円、速達便は890円、店頭受取は無料です。" kicker="EXPRESS" triggerLabel="配送便を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="配送方法を確定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i>¥ 480<span>3〜5日後にお届け</span></i><i>¥ 890<span>翌日にお届け</span></i><i>¥ 0<span>本日 16 時から受取可</span></i></div><fieldset className="pp-options"><legend>発送方法</legend><label><input type="radio" data-popup-radio-group="selection" value="通常便" defaultChecked/><span>通常便</span></label><label><input type="radio" data-popup-radio-group="selection" value="速達便"/><span>速達便</span></label><label><input type="radio" data-popup-radio-group="selection" value="店頭受取"/><span>店頭受取</span></label></fieldset>
  </DispatchSheetDialog>;
}
