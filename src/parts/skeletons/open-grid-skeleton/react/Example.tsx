import React, {useState} from 'react';
import OpenGridSkeleton from './OpenGridSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><OpenGridSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>WORK</small><h3>空間と照明</h3><p>舞台の奥行きをつくる光の設計</p></article></OpenGridSkeleton></>;
}
