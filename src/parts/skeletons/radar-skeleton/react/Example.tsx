import React, {useState} from 'react';
import RadarSkeleton from './RadarSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><RadarSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>RADAR</small><h3>雨雲の観測</h3><p>南西から接近中・次回更新は5分後</p></article></RadarSkeleton></>;
}
