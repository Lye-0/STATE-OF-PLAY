import React, {useState} from 'react';
import StitchedPageSkeleton from './StitchedPageSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><StitchedPageSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>SEWN</small><h3>手製本の記録</h3><p>糸かがり・布張り上製本</p></article></StitchedPageSkeleton></>;
}
