import React, {useState} from 'react';
import NeutralArticleSkeleton from './NeutralArticleSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><NeutralArticleSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="text"><small>NOTES</small><h3>土から器へ</h3><p>乾燥を待つあいだに、釉薬の濃度を決める。</p></article></NeutralArticleSkeleton></>;
}
