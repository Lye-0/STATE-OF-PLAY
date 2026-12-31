import React, {useState} from 'react';
import CheckoutRowSkeleton from './CheckoutRowSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><CheckoutRowSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="cover"><div className="sg-sample-art" aria-hidden="true"></div><small>ORDER</small><h3>藍染の手帳</h3><p>A5判・1冊　合計2,640円</p></article></CheckoutRowSkeleton></>;
}
