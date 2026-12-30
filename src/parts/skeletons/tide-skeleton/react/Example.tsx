import React, {useState} from 'react';
import TideSkeleton from './TideSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><TideSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>TIDE</small><h3>夕刻の満潮</h3><p>港の観測点・17時22分</p></article></TideSkeleton></>;
}
