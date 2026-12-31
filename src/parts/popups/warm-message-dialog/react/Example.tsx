import React,{useState,useId} from 'react';
import WarmMessageDialog from './WarmMessageDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <WarmMessageDialog title="お届けのお知らせ" description="ご注文の本を発送しました。" kicker="MESSAGE" triggerLabel="手紙を読む" open={open} onOpenChange={setOpen} confirmLabel="確認しました" cancelLabel="戻る">
    <div className="pp-callout"><b>到着予定</b><p>明日 · 午前中</p></div>
  </WarmMessageDialog>;
}
