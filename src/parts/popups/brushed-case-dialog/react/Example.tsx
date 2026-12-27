import React,{useState,useId} from 'react';
import BrushedCaseDialog from './BrushedCaseDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <BrushedCaseDialog title="撮影キット" description="屋外撮影に持ち出す機材を確認してください。" kicker="CASE" triggerLabel="機材を確認" open={open} onOpenChange={setOpen} confirmLabel="点検を終える" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i><i></i><i></i></div><fieldset className="pp-options"><legend>持ち物</legend><label><input type="checkbox" value="カメラ本体"/><span>カメラ本体</span></label><label><input type="checkbox" value="交換レンズ"/><span>交換レンズ</span></label><label><input type="checkbox" value="予備電池"/><span>予備電池</span></label></fieldset>
  </BrushedCaseDialog>;
}
