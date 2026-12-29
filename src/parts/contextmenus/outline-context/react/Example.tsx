import React, {useState} from 'react';
import OutlineContext, {type OutlineContextProps} from './OutlineContext';
const initial: OutlineContextProps = {
  "label": "依頼の操作",
  "targetLabel": "修繕依頼",
  "targetDescription": "施設管理",
  "items": [
    {
      "id": "open",
      "label": "詳細を見る",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "再申請",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "引き継ぎ",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "設備担当",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "管理室",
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
      "label": "緊急",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "通知",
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
 return <><OutlineContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
