import React, {useState} from 'react';
import WarmCardSkeleton from './WarmCardSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><WarmCardSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>LETTER</small><h3>旅先から届いた便り</h3><p>小さな駅の待合室にて。</p></article></WarmCardSkeleton></>;
}
