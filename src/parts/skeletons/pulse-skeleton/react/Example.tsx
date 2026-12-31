import React, {useState} from 'react';
import PulseSkeleton from './PulseSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><PulseSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="inline"><small>LIVE</small><h3>次の発車</h3><p>14時32分・海岸線</p></article></PulseSkeleton></>;
}
