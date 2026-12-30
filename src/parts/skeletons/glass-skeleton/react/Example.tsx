import React, {useState} from 'react';
import GlassSkeleton from './GlassSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><GlassSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>GLASS</small><h3>湖畔の朝</h3><p>気温12℃・静かな北風</p></article></GlassSkeleton></>;
}
