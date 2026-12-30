import React, {useState} from 'react';
import PhotoCaptionSkeleton from './PhotoCaptionSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><PhotoCaptionSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="panorama"><div className="sg-sample-art" aria-hidden="true"></div><small>FRAME</small><h3>稜線の向こう</h3><p>北アルプス・午前五時</p></article></PhotoCaptionSkeleton></>;
}
