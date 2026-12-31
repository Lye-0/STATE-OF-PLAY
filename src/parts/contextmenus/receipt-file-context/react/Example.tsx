import React, {useState} from 'react';
import ReceiptFileContext, {type ReceiptFileContextProps} from './ReceiptFileContext';
const initial: ReceiptFileContextProps = {
  "label": "領収書の操作",
  "targetLabel": "Order 042",
  "targetDescription": "印刷費の領収書",
  "items": [
    {
      "id": "open",
      "label": "領収書を開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "控えを複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "仕分け",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "印刷費",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "消耗品費",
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
      "label": "精算済み",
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
 return <><ReceiptFileContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
