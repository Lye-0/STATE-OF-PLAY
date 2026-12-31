import React, {useState} from 'react';
import ListColumnSkeleton from './ListColumnSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ListColumnSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>INDEX</small><h3>目次</h3><p>序章　／　採集　／　記録　／　解説</p></article></ListColumnSkeleton></>;
}
