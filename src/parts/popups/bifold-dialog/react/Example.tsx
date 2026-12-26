import React,{useState,useId} from 'react';
import BifoldDialog from './BifoldDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <BifoldDialog title="冬の短編集" description="左右のページに合わせて余白を設定します。" kicker="EDITION" triggerLabel="見開きを確認" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M12 16Q66 3 118 28Q172 3 228 16V104Q175 91 118 114Q68 91 12 104ZM118 28V114M25 32l74 10M139 42l72 -11M25 44l74 10M139 54l72 -11M25 56l74 10M139 66l72 -11M25 68l74 10M139 78l72 -11M25 80l74 10M139 90l72 -11" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>綴じ方</legend><label><input type="radio" data-popup-radio-group="selection" value="左綴じ" defaultChecked/><span>左綴じ</span></label><label><input type="radio" data-popup-radio-group="selection" value="右綴じ"/><span>右綴じ</span></label></fieldset>
  </BifoldDialog>;
}
