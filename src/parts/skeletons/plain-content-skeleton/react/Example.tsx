import React, {useState} from 'react';
import PlainContentSkeleton from './PlainContentSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><PlainContentSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="text"><small>HELP</small><h3>紙の選び方</h3><p>文字の多い冊子には、反射の少ない紙を。</p></article></PlainContentSkeleton></>;
}
