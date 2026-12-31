import React, {useState} from 'react';
import LetterpressLayoutSkeleton from './LetterpressLayoutSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><LetterpressLayoutSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="text"><small>PROOF</small><h3>鉛とインキ</h3><p>小さな活字が、一行ずつ言葉になる。</p></article></LetterpressLayoutSkeleton></>;
}
