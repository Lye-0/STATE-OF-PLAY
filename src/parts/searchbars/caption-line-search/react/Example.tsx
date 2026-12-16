import React, {useState} from 'react';
import CaptionLineSearch, {type CaptionLineSearchProps} from './CaptionLineSearch';
const initial: CaptionLineSearchProps = {
  "label": "写真のキャプション",
  "placeholder": "撮影地・作品名",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "風景"
    },
    {
      "id": "settings",
      "label": "街並み"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "霧の稜線",
      "description": "長野 · 10月",
      "group": "docs",
      "meta": "06:20",
      "keywords": [
        "06:20",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "潮だまり",
      "description": "神奈川 · 5月",
      "group": "docs",
      "meta": "13:04",
      "keywords": [
        "13:04"
      ]
    },
    {
      "id": "workspace",
      "label": "窓辺の影",
      "description": "京都 · 2月",
      "group": "settings",
      "meta": "16:40",
      "keywords": [
        "16:40"
      ]
    },
    {
      "id": "prototype",
      "label": "雪を待つ森",
      "description": "北海道 · 11月",
      "group": "docs",
      "meta": "15:12",
      "keywords": [
        "15:12"
      ]
    },
    {
      "id": "team",
      "label": "雨の路地",
      "description": "金沢 · 6月",
      "group": "settings",
      "meta": "18:30",
      "keywords": [
        "18:30"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><CaptionLineSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
