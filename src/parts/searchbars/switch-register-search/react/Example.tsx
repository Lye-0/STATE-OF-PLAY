import React, {useState} from 'react';
import SwitchRegisterSearch, {type SwitchRegisterSearchProps} from './SwitchRegisterSearch';
const initial: SwitchRegisterSearchProps = {
  "label": "操作の索引",
  "placeholder": "操作名・キー",
  "filters": [
    {
      "id": "all",
      "label": "すべて"
    },
    {
      "id": "docs",
      "label": "作成"
    },
    {
      "id": "settings",
      "label": "表示"
    }
  ],
  "items": [
    {
      "id": "design",
      "label": "デザインを複製",
      "description": "選択した要素のコピー",
      "group": "docs",
      "meta": "⌘ D",
      "keywords": [
        "⌘ D",
        "design"
      ]
    },
    {
      "id": "research",
      "label": "新規ファイル",
      "description": "空の書類を作成",
      "group": "docs",
      "meta": "⌘ N",
      "keywords": [
        "⌘ N"
      ]
    },
    {
      "id": "workspace",
      "label": "グリッド",
      "description": "補助線の表示切替",
      "group": "settings",
      "meta": "⇧ G",
      "keywords": [
        "⇧ G"
      ]
    },
    {
      "id": "prototype",
      "label": "グループ化",
      "description": "選択した要素をまとめる",
      "group": "docs",
      "meta": "⌘ G",
      "keywords": [
        "⌘ G"
      ]
    },
    {
      "id": "team",
      "label": "全体を表示",
      "description": "画面に合わせる",
      "group": "settings",
      "meta": "⇧ 1",
      "keywords": [
        "⇧ 1"
      ]
    }
  ]
};
export default function Example() {
 const [query,setQuery]=useState('');
 const [message,setMessage]=useState('');
 return <><SwitchRegisterSearch {...initial} query={query} onQueryChange={setQuery} onSubmit={value=>setMessage('検索要求: '+value)} onResult={item=>setMessage('選択: '+item.label)}/><p role="status">{message}</p></>;
}
