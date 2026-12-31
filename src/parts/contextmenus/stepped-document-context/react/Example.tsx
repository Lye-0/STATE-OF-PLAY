import React, {useState} from 'react';
import SteppedDocumentContext, {type SteppedDocumentContextProps} from './SteppedDocumentContext';
const initial: SteppedDocumentContextProps = {
  "label": "組版表の操作",
  "targetLabel": "Type scale",
  "targetDescription": "書体サイズの設計表",
  "items": [
    {
      "id": "open",
      "label": "見本を開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "書式を複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "級数を選ぶ",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "本文用",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "見出し用",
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
      "label": "行送りを固定",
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
 return <><SteppedDocumentContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
