import React, {useState} from 'react';
import IsometricSkeleton from './IsometricSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><IsometricSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="gallery"><div className="sg-sample-art" aria-hidden="true"></div><small>MODEL</small><h3>中庭の構成</h3><p>模型写真・斜め上からの三景</p></article></IsometricSkeleton></>;
}
