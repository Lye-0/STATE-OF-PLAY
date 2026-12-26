import React,{useState,useId} from 'react';
import FoldedFolioDialog from './FoldedFolioDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <FoldedFolioDialog title="一通の手紙" description="折り方に合わせて用紙を選んでください。" kicker="LETTER" triggerLabel="用紙を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M30 12H210V108H30ZM30 12L120 78L210 12M30 108L94 60M210 108L146 60" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>用紙</legend><label><input type="radio" data-popup-radio-group="selection" value="A5便箋" defaultChecked/><span>A5便箋</span></label><label><input type="radio" data-popup-radio-group="selection" value="一筆箋"/><span>一筆箋</span></label><label><input type="radio" data-popup-radio-group="selection" value="カード"/><span>カード</span></label></fieldset>
  </FoldedFolioDialog>;
}
