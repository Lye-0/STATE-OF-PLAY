import React,{useState,useId} from 'react';
import SummaryConfirmDialog from './SummaryConfirmDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <SummaryConfirmDialog title="ご予約の内容" description="6月12日の開始時刻と人数をご確認ください。" kicker="SUMMARY" triggerLabel="予約を確認" open={open} onOpenChange={setOpen} confirmLabel="この内容で進む" cancelLabel="戻る">
    <dl className="pp-summary"><div><dt>開始</dt><dd>14:00</dd></div><div><dt>人数</dt><dd>2名</dd></div><div><dt>滞在</dt><dd>90分</dd></div></dl>
  </SummaryConfirmDialog>;
}
