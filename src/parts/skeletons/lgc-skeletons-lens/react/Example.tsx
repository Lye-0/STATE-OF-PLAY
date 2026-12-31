import React, {useState} from 'react';
import LgcSkeletonsLens from './LgcSkeletonsLens';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><LgcSkeletonsLens {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>LENS</small><h3>満月の出</h3><p>18時43分・東の水平線</p></article></LgcSkeletonsLens></>;
}
