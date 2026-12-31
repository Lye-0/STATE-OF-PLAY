import React, {useState} from 'react';
import DashboardSlotSkeleton from './DashboardSlotSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><DashboardSlotSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>TRAFFIC</small><h3>今週の訪問</h3><p>12,840件・前週比＋8.6％</p></article></DashboardSlotSkeleton></>;
}
