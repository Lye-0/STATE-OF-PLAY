import React, {useState} from 'react';
import CeramicCardSkeleton from './CeramicCardSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><CeramicCardSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="inline"><small>CLAY</small><h3>灰釉の鉢</h3><p>径18cm・信楽の土</p></article></CeramicCardSkeleton></>;
}
