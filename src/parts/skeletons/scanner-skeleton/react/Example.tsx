import React, {useState} from 'react';
import ScannerSkeleton from './ScannerSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ScannerSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>SCAN</small><h3>フィルムの現像</h3><p>カラー反転・35mm</p></article></ScannerSkeleton></>;
}
