import React, {useState} from 'react';
import TableSkeleton from './TableSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><TableSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>DATA</small><h3>在庫一覧</h3><p>用紙　84枚　／　封筒　32枚</p></article></TableSkeleton></>;
}
