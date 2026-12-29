import React, {useState} from 'react';
import SlipContext, {type SlipContextProps} from './SlipContext';
const initial: SlipContextProps = {
  "label": "伝票の操作",
  "targetLabel": "配送伝票",
  "targetDescription": "作品の搬入記録",
  "items": [
    {
      "id": "open",
      "label": "伝票を確認",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複写",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "送り先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "会場",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "倉庫",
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
      "label": "配達を通知",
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
 return <><SlipContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
