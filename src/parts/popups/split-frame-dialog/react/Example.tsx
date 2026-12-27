import React,{useState,useId} from 'react';
import SplitFrameDialog from './SplitFrameDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <SplitFrameDialog title="写真の書き出し" description="用途に合わせて画面の比率を選びます。" kicker="FRAME" triggerLabel="比率を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="比率を確定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><i></i></div><fieldset className="pp-options"><legend>縦横比</legend><label><input type="radio" data-popup-radio-group="selection" value="1 : 1" defaultChecked/><span>1 : 1</span></label><label><input type="radio" data-popup-radio-group="selection" value="3 : 2"/><span>3 : 2</span></label><label><input type="radio" data-popup-radio-group="selection" value="2 : 3"/><span>2 : 3</span></label></fieldset>
  </SplitFrameDialog>;
}
