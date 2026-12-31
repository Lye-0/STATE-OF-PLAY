import React,{useState,useId} from 'react';
import LgcPopupsLens from './LgcPopupsLens';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <LgcPopupsLens title="夜の湖" description="画像のサイズと撮影情報を確認できます。" kicker="GLASS" triggerLabel="写真の詳細" open={open} onOpenChange={setOpen} confirmLabel="確認しました" cancelLabel="戻る">
    <div className="pp-callout"><b>写真情報</b><p>2400×1600 · JPEG</p></div>
  </LgcPopupsLens>;
}
