import React, {useState} from 'react';
import ListCellSkeleton from './ListCellSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ListCellSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="inline"><small>AUDIO</small><h3>雨の路面電車</h3><p>環境音・04分38秒</p></article></ListCellSkeleton></>;
}
