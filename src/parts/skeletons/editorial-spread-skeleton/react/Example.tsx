import React, {useState} from 'react';
import EditorialSpreadSkeleton from './EditorialSpreadSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><EditorialSpreadSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>ISSUE.03</small><h3>白い町の輪郭</h3><p>南イタリアの路地を歩く。</p></article></EditorialSpreadSkeleton></>;
}
