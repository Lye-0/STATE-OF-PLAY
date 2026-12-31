import React, {useState} from 'react';
import PortraitColumnSkeleton from './PortraitColumnSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><PortraitColumnSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>PORTRAIT</small><h3>山下　碧</h3><p>建築写真家・横浜</p></article></PortraitColumnSkeleton></>;
}
