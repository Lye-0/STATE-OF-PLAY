import React,{useState,useId} from 'react';
import VelvetInvitation from './VelvetInvitation';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <VelvetInvitation title="月夜の晩餐" description="あなたのための、小さな時間。" kicker="PRIVATE INVITATION / 09" triggerLabel="招待状を開く" open={open} onOpenChange={setOpen} confirmLabel="招待を確認" cancelLabel="あとで">
    <div className="pp-stamp" aria-hidden="true">✦</div><ul className="pp-lines"><li><span>Occasion</span><b>秋の食事会</b></li><li><span>Date</span><b>10月18日　18:30</b></li><li><span>Dress code</span><b>スマートカジュアル</b></li></ul>
  </VelvetInvitation>;
}
