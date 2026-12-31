import React, {useState} from 'react';
import CompactContext, {type CompactContextProps} from './CompactContext';
const initial: CompactContextProps = {
  "label": "Sprint 12の操作",
  "targetLabel": "Sprint 12",
  "targetDescription": "開発タスク",
  "items": [
    {
      "id": "open",
      "label": "詳細を開く",
      "icon": "file",
      "shortcut": "Enter"
    },
    {
      "id": "copy",
      "label": "タスクを複製",
      "icon": "copy",
      "shortcut": "Ctrl D"
    },
    {
      "id": "move",
      "label": "担当者",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "自分",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "チーム",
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
      "label": "優先表示",
      "kind": "checkbox",
      "checked": true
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
    },
    {
      "id": "share",
      "label": "公開",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><CompactContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
