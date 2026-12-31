import React, {useState} from 'react';
import TextSkeleton from './TextSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><TextSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="text"><small>VERSE</small><h3>潮が引く</h3><p>足跡の先に、細い水の道が残った。</p></article></TextSkeleton></>;
}
