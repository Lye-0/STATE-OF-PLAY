import React, {useState} from 'react';
import CompactRowContext, {type CompactRowContextProps} from './CompactRowContext';
const initial: CompactRowContextProps = {
  "label": "交通費の操作",
  "targetLabel": "交通費",
  "targetDescription": "経費明細",
  "items": [
    {
      "id": "open",
      "label": "編集",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複写",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "費目",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "旅費",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "通勤費",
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
      "label": "承認依頼",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><CompactRowContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
