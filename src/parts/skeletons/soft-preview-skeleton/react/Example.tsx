import React, {useState} from 'react';
import SoftPreviewSkeleton from './SoftPreviewSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><SoftPreviewSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="inline"><small>SAVED</small><h3>保存した記事</h3><p>読書リスト・未読5件</p></article></SoftPreviewSkeleton></>;
}
