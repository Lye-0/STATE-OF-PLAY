import React, {useState} from 'react';
import InkContext, {type InkContextProps} from './InkContext';
const initial: InkContextProps = {
  "label": "覚書の操作",
  "targetLabel": "余白の研究",
  "targetDescription": "装丁についての覚書",
  "items": [
    {
      "id": "open",
      "label": "原稿を読む",
      "icon": "pencil"
    },
    {
      "id": "copy",
      "label": "写しを作る",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "章へ移動",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "序章",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "終章",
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
      "label": "縦組み",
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
 return <><InkContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
