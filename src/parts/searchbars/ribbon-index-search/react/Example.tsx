import React, {useState} from 'react';
import RibbonIndexSearch, {type RibbonIndexSearchProps} from './RibbonIndexSearch';
const initial: RibbonIndexSearchProps = {
  "label": "保存した記事",
  "placeholder": "展示名・会場",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "展示"
    },
    {
      "id": "settings",
      "label": "イベント"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "形の設計",
      "description": "市立美術館 · 本館",
      "group": "docs",
      "meta": "01",
      "keywords": [
        "01",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "窓からの風景",
      "description": "北ギャラリー",
      "group": "docs",
      "meta": "02",
      "keywords": [
        "02"
      ]
    },
    {
      "id": "workspace",
      "label": "夜の鑑賞会",
      "description": "市立美術館 · 中庭",
      "group": "settings",
      "meta": "18:00",
      "keywords": [
        "18:00"
      ]
    },
    {
      "id": "prototype",
      "label": "光の標本",
      "description": "写真美術館",
      "group": "docs",
      "meta": "03",
      "keywords": [
        "03"
      ]
    },
    {
      "id": "team",
      "label": "作家と歩く",
      "description": "北ギャラリー",
      "group": "settings",
      "meta": "14:30",
      "keywords": [
        "14:30"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><RibbonIndexSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
