import React, {useState} from 'react';
import LetterpressQuerySearch, {type LetterpressQuerySearchProps} from './LetterpressQuerySearch';
const initial: LetterpressQuerySearchProps = {
  "label": "新刊案内",
  "placeholder": "題名・著者",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "書籍"
    },
    {
      "id": "settings",
      "label": "雑誌"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "余白の設計",
      "description": "森 遥 · 造形社",
      "group": "docs",
      "meta": "2024",
      "keywords": [
        "2024",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "窓辺の植物",
      "description": "深谷 澪 · 木立出版",
      "group": "docs",
      "meta": "2021",
      "keywords": [
        "2021"
      ]
    },
    {
      "id": "workspace",
      "label": "紙と活字",
      "description": "特集　美しい製本",
      "group": "settings",
      "meta": "vol.8",
      "keywords": [
        "vol.8"
      ]
    },
    {
      "id": "prototype",
      "label": "色の記憶",
      "description": "石田 凛 · 朝日文庫",
      "group": "docs",
      "meta": "2023",
      "keywords": [
        "2023"
      ]
    },
    {
      "id": "team",
      "label": "生活のかたち",
      "description": "特集　小さな工房",
      "group": "settings",
      "meta": "vol.4",
      "keywords": [
        "vol.4"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><LetterpressQuerySearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
