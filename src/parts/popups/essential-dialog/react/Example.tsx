import React,{useState,useId} from 'react';
import EssentialDialog from './EssentialDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <EssentialDialog title="共有リンク" description="リンクを知っている人だけが閲覧できます。" kicker="SHARE" triggerLabel="共有を確認" open={open} onOpenChange={setOpen} confirmLabel="権限を確認" cancelLabel="戻る">
    <div className="pp-callout"><b>対象</b><p>ワークスペース · 閲覧のみ</p></div>
  </EssentialDialog>;
}
