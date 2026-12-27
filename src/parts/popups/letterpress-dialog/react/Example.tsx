import React,{useState,useId} from 'react';
import LetterpressDialog from './LetterpressDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <LetterpressDialog title="活字見本" description="印刷する見出しの書体を選んでください。" kicker="PRESS" triggerLabel="活字を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="この書体を使う" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true">花鳥風月<span>Type &amp; Form 0123</span></div><fieldset className="pp-options"><legend>書体</legend><label><input type="radio" data-popup-radio-group="selection" value="明朝" defaultChecked/><span>明朝</span></label><label><input type="radio" data-popup-radio-group="selection" value="ゴシック"/><span>ゴシック</span></label><label><input type="radio" data-popup-radio-group="selection" value="等幅"/><span>等幅</span></label></fieldset>
  </LetterpressDialog>;
}
