import React, {useState} from 'react';
import FoldContext, {type FoldContextProps} from './FoldContext';
const initial: FoldContextProps = {
  "label": "招待状の操作",
  "targetLabel": "招待状",
  "targetDescription": "内覧会の案内原稿",
  "items": [
    {
      "id": "open",
      "label": "開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "控えを作る",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "送り先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "招待客",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "スタッフ",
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
      "label": "返信を通知",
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
 return <><FoldContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
