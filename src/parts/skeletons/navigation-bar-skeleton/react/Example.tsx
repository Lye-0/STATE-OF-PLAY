import React, {useState} from 'react';
import NavigationBarSkeleton from './NavigationBarSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><NavigationBarSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>MENU</small><h3>美術館案内</h3><p>展覧会　開館時間　アクセス</p></article></NavigationBarSkeleton></>;
}
