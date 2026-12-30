import React, {useState} from 'react';
import FoldingSkeleton from './FoldingSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><FoldingSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>MAP</small><h3>旧街道を歩く</h3><p>宿場町から峠までの散策路</p></article></FoldingSkeleton></>;
}
