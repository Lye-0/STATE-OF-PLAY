import React, {useState} from 'react';
import SlottedMailSearch, {type SlottedMailSearchProps} from './SlottedMailSearch';
const initial: SlottedMailSearchProps = {
  "label": "受信トレイ",
  "placeholder": "件名・差出人",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "未読"
    },
    {
      "id": "settings",
      "label": "既読"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "デザイン案の確認",
      "description": "高橋 凛 · 制作室",
      "group": "docs",
      "meta": "10:32",
      "keywords": [
        "10:32",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "撮影日のご相談",
      "description": "小川 遥",
      "group": "docs",
      "meta": "09:15",
      "keywords": [
        "09:15"
      ]
    },
    {
      "id": "workspace",
      "label": "見積書を送付します",
      "description": "北印刷",
      "group": "settings",
      "meta": "昨日",
      "keywords": [
        "昨日"
      ]
    },
    {
      "id": "prototype",
      "label": "校正のお願い",
      "description": "編集部",
      "group": "docs",
      "meta": "昨日",
      "keywords": [
        "昨日"
      ]
    },
    {
      "id": "team",
      "label": "定例会の資料",
      "description": "木村 澪",
      "group": "settings",
      "meta": "火曜",
      "keywords": [
        "火曜"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><SlottedMailSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
