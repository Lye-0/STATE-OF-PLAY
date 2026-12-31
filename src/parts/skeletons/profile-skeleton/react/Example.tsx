import React, {useState} from 'react';
import ProfileSkeleton from './ProfileSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ProfileSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="inline"><small>YK</small><h3>木村　悠</h3><p>編集部・東京</p></article></ProfileSkeleton></>;
}
