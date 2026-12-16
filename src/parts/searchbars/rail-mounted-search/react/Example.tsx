import React, {useState} from 'react';
import RailMountedSearch, {type RailMountedSearchProps} from './RailMountedSearch';
const initial: RailMountedSearchProps = {
  "label": "路線図から探す",
  "placeholder": "駅名・路線名",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "本線"
    },
    {
      "id": "settings",
      "label": "支線"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "美術館前",
      "description": "本線 · 北口",
      "group": "docs",
      "meta": "M01",
      "keywords": [
        "M01",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "中央広場",
      "description": "本線 · 支線乗換",
      "group": "docs",
      "meta": "M02",
      "keywords": [
        "M02"
      ]
    },
    {
      "id": "workspace",
      "label": "西公園",
      "description": "公園支線",
      "group": "settings",
      "meta": "P01",
      "keywords": [
        "P01"
      ]
    },
    {
      "id": "prototype",
      "label": "図書館前",
      "description": "本線 · 南口",
      "group": "docs",
      "meta": "M03",
      "keywords": [
        "M03"
      ]
    },
    {
      "id": "team",
      "label": "植物園",
      "description": "公園支線 · 終点",
      "group": "settings",
      "meta": "P02",
      "keywords": [
        "P02"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><RailMountedSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
