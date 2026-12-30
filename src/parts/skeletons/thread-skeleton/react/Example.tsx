import React, {useState} from 'react';
import ThreadSkeleton from './ThreadSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ThreadSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>LOOM</small><h3>綾織りの試作</h3><p>経糸は麻、緯糸は絹。</p></article></ThreadSkeleton></>;
}
