import React, {useState} from 'react';
import StitchedQuerySearch, {type StitchedQuerySearchProps} from './StitchedQuerySearch';
const initial: StitchedQuerySearchProps = {
  "label": "作品台帳",
  "placeholder": "作品名・産地",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "陶器"
    },
    {
      "id": "settings",
      "label": "木工"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "白磁の花器",
      "description": "有田 · 杉山窯",
      "group": "docs",
      "meta": "¥6,400",
      "keywords": [
        "¥6,400",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "青磁の小鉢",
      "description": "瀬戸 · 川原窯",
      "group": "docs",
      "meta": "¥2,800",
      "keywords": [
        "¥2,800"
      ]
    },
    {
      "id": "workspace",
      "label": "桜の丸盆",
      "description": "飛騨 · 谷工房",
      "group": "settings",
      "meta": "¥4,500",
      "keywords": [
        "¥4,500"
      ]
    },
    {
      "id": "prototype",
      "label": "粉引の平皿",
      "description": "益子 · 丘の窯",
      "group": "docs",
      "meta": "¥3,200",
      "keywords": [
        "¥3,200"
      ]
    },
    {
      "id": "team",
      "label": "楢の匙",
      "description": "旭川 · 木立舎",
      "group": "settings",
      "meta": "¥1,600",
      "keywords": [
        "¥1,600"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><StitchedQuerySearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
