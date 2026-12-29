import React, {useState} from 'react';
import WarmProjectContext, {type WarmProjectContextProps} from './WarmProjectContext';
const initial: WarmProjectContextProps = {
  "label": "制作進行表の操作",
  "targetLabel": "制作進行表",
  "targetDescription": "プロジェクト管理",
  "items": [
    {
      "id": "open",
      "label": "予定を確認",
      "icon": "file",
      "shortcut": "Enter"
    },
    {
      "id": "copy",
      "label": "週を複製",
      "icon": "copy",
      "shortcut": "Ctrl D"
    },
    {
      "id": "move",
      "label": "表示期間",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "今週",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "来週",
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
      "label": "休日表示",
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
    },
    {
      "id": "share",
      "label": "招待",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><WarmProjectContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
