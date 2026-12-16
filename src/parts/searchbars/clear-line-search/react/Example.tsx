import React, {useState} from 'react';
import ClearLineSearch, {type ClearLineSearchProps} from './ClearLineSearch';
const initial: ClearLineSearchProps = {
  "label": "ヘルプを検索",
  "placeholder": "知りたいこと",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "使い方"
    },
    {
      "id": "settings",
      "label": "設定"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "デザインを共有する",
      "description": "リンクを発行する手順",
      "group": "docs",
      "meta": "共有",
      "keywords": [
        "共有",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "資料を保存する",
      "description": "保存形式について",
      "group": "docs",
      "meta": "保存",
      "keywords": [
        "保存"
      ]
    },
    {
      "id": "workspace",
      "label": "通知を変更する",
      "description": "受け取るメールの種類",
      "group": "settings",
      "meta": "通知",
      "keywords": [
        "通知"
      ]
    },
    {
      "id": "prototype",
      "label": "共同編集を始める",
      "description": "メンバーの招待",
      "group": "docs",
      "meta": "共有",
      "keywords": [
        "共有"
      ]
    },
    {
      "id": "team",
      "label": "名前を変更する",
      "description": "プロフィールを編集",
      "group": "settings",
      "meta": "個人",
      "keywords": [
        "個人"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><ClearLineSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
