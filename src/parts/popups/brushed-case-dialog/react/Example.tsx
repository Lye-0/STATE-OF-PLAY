import React,{useState,useId} from 'react';
import BrushedCaseDialog from './BrushedCaseDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <BrushedCaseDialog title="撮影キット" description="屋外撮影に持ち出す機材を確認してください。" kicker="CASE" triggerLabel="機材を確認" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M44 40H90L100 22H149L159 40H196V108H44ZM51 30H70V40M151 73a28 28 0 1 1 -56 0a28 28 0 1 1 56 0M141 73a18 18 0 1 1 -36 0a18 18 0 1 1 36 0M53 49H72" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>持ち物</legend><label><input type="checkbox" value="カメラ本体"/><span>カメラ本体</span></label><label><input type="checkbox" value="交換レンズ"/><span>交換レンズ</span></label><label><input type="checkbox" value="予備電池"/><span>予備電池</span></label></fieldset>
  </BrushedCaseDialog>;
}
