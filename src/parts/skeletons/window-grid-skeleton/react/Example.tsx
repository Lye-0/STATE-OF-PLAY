import React, {useState} from 'react';
import WindowGridSkeleton from './WindowGridSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><WindowGridSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="gallery"><div className="sg-sample-art" aria-hidden="true"></div><small>VIEW</small><h3>四季の窓</h3><p>庭の定点撮影・一年間</p></article></WindowGridSkeleton></>;
}
