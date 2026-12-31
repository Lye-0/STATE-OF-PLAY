import React, {useState} from 'react';
import ConversationSkeleton from './ConversationSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><ConversationSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="chat"><small>CHAT</small><h3>中庭にいます。</h3><p>了解、今そちらに向かいます。</p></article></ConversationSkeleton></>;
}
