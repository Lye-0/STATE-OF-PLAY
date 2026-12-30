import React, {useState} from 'react';
import ColumnCopySkeleton from './ColumnCopySkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ColumnCopySkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>COLUMN</small><h3>海を渡る紙</h3><p>越前の工房から、世界の版画家へ。</p></article></ColumnCopySkeleton></>;
}
