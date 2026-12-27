import React,{useState,useId} from 'react';
import PlainConfirmDialog from './PlainConfirmDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <PlainConfirmDialog title="共同編集を終了" description="編集内容はドキュメントに残ります。" kicker="LEAVE" triggerLabel="退出を確認" open={open} onOpenChange={setOpen} confirmLabel="退出する" cancelLabel="戻る">
    <div className="pp-callout"><b>ドキュメント</b><p>企画書 · 編集中のメンバー3人</p></div>
  </PlainConfirmDialog>;
}
