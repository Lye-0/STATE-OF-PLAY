import React, {useState} from 'react';
import RailClampContext, {type RailClampContextProps} from './RailClampContext';
const initial: RailClampContextProps = {
  "label": "設計書の操作",
  "targetLabel": "Mount 02",
  "targetDescription": "固定具の設計書",
  "items": [
    {
      "id": "open",
      "label": "組立図を確認",
      "icon": "grid"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "固定先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "上部",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "下部",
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
      "label": "寸法を固定",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "干渉を通知",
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
 return <><RailClampContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
