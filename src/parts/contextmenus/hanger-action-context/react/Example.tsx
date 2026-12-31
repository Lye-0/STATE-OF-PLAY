import React, {useState} from 'react';
import HangerActionContext, {type HangerActionContextProps} from './HangerActionContext';
const initial: HangerActionContextProps = {
  "label": "見本帳の操作",
  "targetLabel": "Samples",
  "targetDescription": "素材見本の一覧",
  "items": [
    {
      "id": "open",
      "label": "見本を開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "素材別",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "綿",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "麻",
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
      "label": "在庫の変化を通知",
      "kind": "checkbox",
      "checked": true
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
 return <><HangerActionContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
