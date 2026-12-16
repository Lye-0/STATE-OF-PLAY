import React, {useState} from 'react';
import SwitchboardSearch, {type SwitchboardSearchProps} from './SwitchboardSearch';
const initial: SwitchboardSearchProps = {
  "label": "チャンネル選択",
  "placeholder": "曲名・作者",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "楽曲"
    },
    {
      "id": "settings",
      "label": "環境音"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "Tidal Forms",
      "description": "音響設計　伊藤 澪",
      "group": "docs",
      "meta": "03:42",
      "keywords": [
        "03:42",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "Blue Hour",
      "description": "岡田 凪",
      "group": "docs",
      "meta": "04:18",
      "keywords": [
        "04:18"
      ]
    },
    {
      "id": "workspace",
      "label": "波打ち際",
      "description": "鎌倉 · 早朝",
      "group": "settings",
      "meta": "12:00",
      "keywords": [
        "12:00"
      ]
    },
    {
      "id": "prototype",
      "label": "Slow Current",
      "description": "小野 澄",
      "group": "docs",
      "meta": "02:56",
      "keywords": [
        "02:56"
      ]
    },
    {
      "id": "team",
      "label": "海辺の風",
      "description": "能登 · 夕暮れ",
      "group": "settings",
      "meta": "08:30",
      "keywords": [
        "08:30"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><SwitchboardSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
