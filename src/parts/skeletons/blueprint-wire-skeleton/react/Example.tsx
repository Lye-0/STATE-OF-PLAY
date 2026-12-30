import React, {useState} from 'react';
import BlueprintWireSkeleton from './BlueprintWireSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><BlueprintWireSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="gallery"><div className="sg-sample-art" aria-hidden="true"></div><small>WIRE.04</small><h3>予約画面の設計</h3><p>検索・空席照会・確定</p></article></BlueprintWireSkeleton></>;
}
