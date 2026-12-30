import React, {useState} from 'react';
import FileTreeSkeleton from './FileTreeSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><FileTreeSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="sheet"><small>STUDIO</small><h3>図面フォルダ</h3><p>原図　／　校正　／　入稿用</p></article></FileTreeSkeleton></>;
}
