import React, {useState} from 'react';
import LgcSkeletonsMist from './LgcSkeletonsMist';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><LgcSkeletonsMist {...initial} loading={loading}><article className="sg-sample" data-format="inline"><small>MIST</small><h3>霧の予報</h3><p>朝の峠では視界が狭まります</p></article></LgcSkeletonsMist></>;
}
