import React, {useState} from 'react';
import PaperContext, {type PaperContextProps} from './PaperContext';
const initial: PaperContextProps = {
  "label": "原稿 03の操作",
  "targetLabel": "原稿 03",
  "targetDescription": "校正中",
  "items": [
    {
      "id": "open",
      "label": "読む",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "送付先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "著者",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "編集部",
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
      "label": "校了",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "返信通知",
      "kind": "checkbox"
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
    },
    {
      "id": "share",
      "label": "入稿",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><PaperContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
