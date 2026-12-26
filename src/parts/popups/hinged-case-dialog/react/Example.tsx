import React,{useState,useId} from 'react';
import HingedCaseDialog from './HingedCaseDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <HingedCaseDialog title="革の道具箱" description="作業前に道具を点検します。" kicker="ATELIER" triggerLabel="道具を確認" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M30 20H210V108H30ZM30 48H210M72 38V59H94V38ZM146 38V59H168V38ZM94 20V10H146V20M40 78H200M40 87H200" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>点検項目</legend><label><input type="checkbox" value="菱目打ち"/><span>菱目打ち</span></label><label><input type="checkbox" value="縫い針"/><span>縫い針</span></label><label><input type="checkbox" value="糸"/><span>糸</span></label></fieldset>
  </HingedCaseDialog>;
}
