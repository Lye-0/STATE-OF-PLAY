import React, {useState} from 'react';
import EditorialTypeSkeleton from './EditorialTypeSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><EditorialTypeSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="text"><small>ESSAY</small><h3>余白の速度</h3><p>文字のないところに、読み手の呼吸が入る。</p></article></EditorialTypeSkeleton></>;
}
