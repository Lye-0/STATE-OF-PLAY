import React, {useState} from 'react';
import GalleryGridSkeleton from './GalleryGridSkeleton';
const initial = {
  "label": "コンテンツを読み込んでいます",
  "loading": true,
  "rows": 4
};
export default function Example() {
 const [loading,setLoading]=useState(true);
 return <><button type="button" onClick={()=>setLoading(v=>!v)}>読み込み状態を切り替える（デモ）</button><GalleryGridSkeleton {...initial} loading={loading}><article className="sg-sample" data-format="gallery"><div className="sg-sample-art" aria-hidden="true"></div><small>ROOM.3</small><h3>光の標本</h3><p>多重露光による三連作</p></article></GalleryGridSkeleton></>;
}
