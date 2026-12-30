import React, {useState} from 'react';
import WireframeSkeleton from './WireframeSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><WireframeSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>DRAFT</small><h3>展示室の寸法</h3><p>幅8.4m　奥行き12m　天井高4m</p></article></WireframeSkeleton></>;
}
