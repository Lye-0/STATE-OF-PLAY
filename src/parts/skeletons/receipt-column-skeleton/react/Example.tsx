import React, {useState} from 'react';
import ReceiptColumnSkeleton from './ReceiptColumnSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ReceiptColumnSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>BILL</small><h3>お会計</h3><p>珈琲とトースト　合計980円</p></article></ReceiptColumnSkeleton></>;
}
