import React,{useState,useId} from 'react';
import CompactActionDialog from './CompactActionDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <CompactActionDialog title="ページを複製" description="元のページはそのまま残ります。" kicker="COPY" triggerLabel="複製を確認" open={open} onOpenChange={setOpen} confirmLabel="複製する" cancelLabel="戻る">
    <div className="pp-callout"><b>複製する対象</b><p>春の展示計画 · 12ページ</p></div>
  </CompactActionDialog>;
}
