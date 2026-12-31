import React, {useState} from 'react';
import StoneMosaicSkeleton from './StoneMosaicSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><StoneMosaicSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="gallery"><div className="sg-sample-art" aria-hidden="true"></div><small>STONE</small><h3>産地別の石材</h3><p>凝灰岩・花崗岩・粘板岩</p></article></StoneMosaicSkeleton></>;
}
