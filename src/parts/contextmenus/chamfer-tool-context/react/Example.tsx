import React, {useState} from 'react';
import ChamferToolContext, {type ChamferToolContextProps} from './ChamferToolContext';
const initial: ChamferToolContextProps = {
  "label": "図面の操作",
  "targetLabel": "Prototype 03",
  "targetDescription": "試作機の組立図",
  "items": [
    {
      "id": "open",
      "label": "図面を開く",
      "icon": "pencil",
      "shortcut": "Enter"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy",
      "shortcut": "Ctrl D"
    },
    {
      "id": "move",
      "label": "保存先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "作業中",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "完成版",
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
      "label": "グリッド",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "ガイド",
      "kind": "checkbox"
    },
    {
      "id": "sep-b",
      "label": "",
      "kind": "separator"
    },
    {
      "id": "delete",
      "label": "試作を削除",
      "icon": "trash",
      "danger": true
    },
    {
      "id": "share",
      "label": "版を公開",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><ChamferToolContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
