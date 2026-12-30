import React, {useState} from 'react';
import FeatureGridSkeleton from './FeatureGridSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><FeatureGridSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="gallery"><div className="sg-sample-art" aria-hidden="true"></div><small>GUIDE</small><h3>製本の手引き</h3><p>折り・かがり・断裁まで</p></article></FeatureGridSkeleton></>;
}
