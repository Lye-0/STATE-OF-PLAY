import React,{useState,useId} from 'react';
import ConsoleBayDialog from './ConsoleBayDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <ConsoleBayDialog title="モニター出力" description="HP はヘッドホン、SP はスピーカーです。" kicker="AUDIO" triggerLabel="信号を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="出力を切り替える" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><span>HP</span><i></i><span>SP</span><i></i></div><fieldset className="pp-options"><legend>出力先</legend><label><input type="radio" data-popup-radio-group="selection" value="ヘッドホン" defaultChecked/><span>ヘッドホン</span></label><label><input type="radio" data-popup-radio-group="selection" value="スピーカー"/><span>スピーカー</span></label><label><input type="radio" data-popup-radio-group="selection" value="両方"/><span>両方</span></label></fieldset>
  </ConsoleBayDialog>;
}
