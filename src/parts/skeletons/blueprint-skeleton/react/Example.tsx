import React, {useState} from 'react';
import BlueprintSkeleton from './BlueprintSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><BlueprintSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>PLAN.02</small><h3>海辺の小さな家</h3><p>平面図・南立面図／縮尺1対100</p></article></BlueprintSkeleton></>;
}
