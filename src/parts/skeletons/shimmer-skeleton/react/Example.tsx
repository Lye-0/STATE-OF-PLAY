import React, {useState} from 'react';
import ShimmerSkeleton from './ShimmerSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ShimmerSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>NEWS</small><h3>河岸の朝市</h3><p>日曜は朝8時から開催</p></article></ShimmerSkeleton></>;
}
