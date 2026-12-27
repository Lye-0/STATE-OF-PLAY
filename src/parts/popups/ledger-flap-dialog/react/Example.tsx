import React,{useState,useId} from 'react';
import LedgerFlapDialog from './LedgerFlapDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <LedgerFlapDialog title="月末の精算" description="集計期間は4月1日から30日です。" kicker="LEDGER" triggerLabel="精算内容" open={open} onOpenChange={setOpen} confirmLabel="明細を確認" cancelLabel="戻る">
    <dl className="pp-summary"><div><dt>交通費</dt><dd>¥12,400</dd></div><div><dt>消耗品</dt><dd>¥3,600</dd></div><div><dt>合計</dt><dd>¥16,000</dd></div></dl>
  </LedgerFlapDialog>;
}
