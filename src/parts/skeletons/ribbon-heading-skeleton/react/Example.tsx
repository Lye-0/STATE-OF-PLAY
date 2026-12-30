import React, {useState} from 'react';
import RibbonHeadingSkeleton from './RibbonHeadingSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><RibbonHeadingSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>SPECIAL</small><h3>春の工芸市</h3><p>4月12日から・市民広場</p></article></RibbonHeadingSkeleton></>;
}
