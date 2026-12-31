import React,{useState,useId} from 'react';
import SeparatedPlinthDialog from './SeparatedPlinthDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <SeparatedPlinthDialog title="オブジェの配置" description="作品に合わせて台の高さを選んでください。" kicker="OBJECT" triggerLabel="展示台を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="高さを確定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i></div><fieldset className="pp-options"><legend>高さ</legend><label><input type="radio" data-popup-radio-group="selection" value="60cm" defaultChecked/><span>60cm</span></label><label><input type="radio" data-popup-radio-group="selection" value="90cm"/><span>90cm</span></label><label><input type="radio" data-popup-radio-group="selection" value="120cm"/><span>120cm</span></label></fieldset>
  </SeparatedPlinthDialog>;
}
