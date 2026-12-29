import React, {useState} from 'react';
import PetalContext, {type PetalContextProps} from './PetalContext';
const initial: PetalContextProps = {
  "label": "日誌の操作",
  "targetLabel": "Flora",
  "targetDescription": "花の観察日誌",
  "items": [
    {
      "id": "open",
      "label": "日誌を読む",
      "icon": "pencil"
    },
    {
      "id": "copy",
      "label": "写しを作る",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "分類",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "春の花",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "夏の花",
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
      "label": "標本を固定",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "開花を通知",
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
      "label": "一般公開",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><PetalContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
