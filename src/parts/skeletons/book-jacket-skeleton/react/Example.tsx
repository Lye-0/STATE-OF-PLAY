import React, {useState} from 'react';
import BookJacketSkeleton from './BookJacketSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><BookJacketSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>VOL.06</small><h3>水脈の記憶</h3><p>風景の変遷を追う、六つの紀行。</p></article></BookJacketSkeleton></>;
}
