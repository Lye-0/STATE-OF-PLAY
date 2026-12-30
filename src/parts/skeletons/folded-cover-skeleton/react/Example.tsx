import React, {useState} from 'react';
import FoldedCoverSkeleton from './FoldedCoverSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><FoldedCoverSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>FOLD</small><h3>夜の植物園</h3><p>夜間開園のご案内・入場は北門から</p></article></FoldedCoverSkeleton></>;
}
