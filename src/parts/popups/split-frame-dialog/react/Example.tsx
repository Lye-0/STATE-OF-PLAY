import React,{useState,useId} from 'react';
import SplitFrameDialog from './SplitFrameDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <SplitFrameDialog title="写真の書き出し" description="用途に合わせて画面の比率を選びます。" kicker="FRAME" triggerLabel="比率を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M4 99L88 34L156 98L192 71L236 103M155 25a15 15 0 1 1 30 0a15 15 0 1 1 -30 0" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>縦横比</legend><label><input type="radio" data-popup-radio-group="selection" value="正方形" defaultChecked/><span>正方形</span></label><label><input type="radio" data-popup-radio-group="selection" value="横長"/><span>横長</span></label><label><input type="radio" data-popup-radio-group="selection" value="縦長"/><span>縦長</span></label></fieldset>
  </SplitFrameDialog>;
}
