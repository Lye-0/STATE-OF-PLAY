import React, {useState} from 'react';
import RulerEdgeSearch, {type RulerEdgeSearchProps} from './RulerEdgeSearch';
const initial: RulerEdgeSearchProps = {
  "label": "制作データ",
  "placeholder": "形式・ファイル名",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "画像"
    },
    {
      "id": "settings",
      "label": "資料"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "Design.png",
      "description": "メインビジュアル",
      "group": "docs",
      "meta": "PNG",
      "keywords": [
        "PNG",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "Logo.svg",
      "description": "ロゴとシンボル",
      "group": "docs",
      "meta": "SVG",
      "keywords": [
        "SVG"
      ]
    },
    {
      "id": "workspace",
      "label": "仕様書.pdf",
      "description": "プロジェクト資料",
      "group": "settings",
      "meta": "PDF",
      "keywords": [
        "PDF"
      ]
    },
    {
      "id": "prototype",
      "label": "Cover.jpg",
      "description": "冊子の表紙",
      "group": "docs",
      "meta": "JPG",
      "keywords": [
        "JPG"
      ]
    },
    {
      "id": "team",
      "label": "カラーガイド.pdf",
      "description": "ブランド資料",
      "group": "settings",
      "meta": "PDF",
      "keywords": [
        "PDF"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><RulerEdgeSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
