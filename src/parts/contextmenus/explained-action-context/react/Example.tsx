import React, {useState} from 'react';
import ExplainedActionContext, {type ExplainedActionContextProps} from './ExplainedActionContext';
const initial: ExplainedActionContextProps = {
  "label": "記事を管理",
  "targetLabel": "操作ガイド",
  "targetDescription": "サポート記事",
  "items": [
    {
      "id": "open",
      "label": "記事を開く",
      "icon": "file",
      "shortcut": "Enter"
    },
    {
      "id": "copy",
      "label": "下書きに複製",
      "icon": "copy",
      "shortcut": "Ctrl D",
      "description": "公開中の記事はそのまま残ります"
    },
    {
      "id": "move",
      "label": "カテゴリ",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "入門",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "応用",
          "icon": "folder"
        }
      ]
    },
    {
      "id": "sep-a",
      "label": "",
      "kind": "separator"
    },
    {
      "id": "pin",
      "label": "おすすめに表示",
      "kind": "checkbox",
      "checked": true,
      "description": "ヘルプの先頭に掲載します"
    },
    {
      "id": "notify",
      "label": "変更を通知",
      "kind": "checkbox"
    },
    {
      "id": "sep-b",
      "label": "",
      "kind": "separator"
    },
    {
      "id": "delete",
      "label": "削除",
      "icon": "trash",
      "danger": true
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><ExplainedActionContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
