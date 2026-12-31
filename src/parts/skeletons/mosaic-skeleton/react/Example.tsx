import React, {useState} from 'react';
import MosaicSkeleton from './MosaicSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><MosaicSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="gallery"><div className="sg-sample-art" aria-hidden="true"></div><small>GRID</small><h3>石と庭</h3><p>砂紋・石組み・苔</p></article></MosaicSkeleton></>;
}
