import React, {useState} from 'react';
import PlainDocumentContext, {type PlainDocumentContextProps} from './PlainDocumentContext';
const initial: PlainDocumentContextProps = {
  "label": "請求書の操作",
  "targetLabel": "Invoice 078",
  "targetDescription": "請求書  /  7月分",
  "items": [
    {
      "id": "open",
      "label": "閲覧",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "控えを作成",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "回覧先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "経理部",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "営業部",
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
      "label": "承認済み",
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
      "label": "破棄",
      "icon": "trash",
      "danger": true
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><PlainDocumentContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
