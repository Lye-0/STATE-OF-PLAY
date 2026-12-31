import React,{useState,useId} from 'react';
import BifoldDialog from './BifoldDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <BifoldDialog title="冬の短編集" description="本を開く向きを選んでください。" kicker="EDITION" triggerLabel="見開きを確認" open={open} onOpenChange={setOpen} confirmLabel="綴じ方を決める" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i></div><fieldset className="pp-options"><legend>綴じ方</legend><label><input type="radio" data-popup-radio-group="selection" value="左綴じ" defaultChecked/><span>左綴じ</span></label><label><input type="radio" data-popup-radio-group="selection" value="右綴じ"/><span>右綴じ</span></label></fieldset>
  </BifoldDialog>;
}
