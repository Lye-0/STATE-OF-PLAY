import React, {useState} from 'react';
import RadarWindowSearch, {type RadarWindowSearchProps} from './RadarWindowSearch';
const initial: RadarWindowSearchProps = {
  "label": "観測データ",
  "placeholder": "山・海岸の名前",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "山岳"
    },
    {
      "id": "settings",
      "label": "海岸"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "北岳",
      "description": "山梨県 · 南アルプス",
      "group": "docs",
      "meta": "3193 m",
      "keywords": [
        "3193 m",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "白山",
      "description": "石川県 · 両白山地",
      "group": "docs",
      "meta": "2702 m",
      "keywords": [
        "2702 m"
      ]
    },
    {
      "id": "workspace",
      "label": "室戸岬",
      "description": "高知県 · 太平洋",
      "group": "settings",
      "meta": "19 m",
      "keywords": [
        "19 m"
      ]
    },
    {
      "id": "prototype",
      "label": "大山",
      "description": "鳥取県 · 伯耆",
      "group": "docs",
      "meta": "1729 m",
      "keywords": [
        "1729 m"
      ]
    },
    {
      "id": "team",
      "label": "襟裳岬",
      "description": "北海道 · 日高",
      "group": "settings",
      "meta": "63 m",
      "keywords": [
        "63 m"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><RadarWindowSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
