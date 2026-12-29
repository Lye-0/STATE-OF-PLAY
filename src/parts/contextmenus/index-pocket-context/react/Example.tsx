import React, {useState} from 'react';
import IndexPocketContext, {type IndexPocketContextProps} from './IndexPocketContext';
const initial: IndexPocketContextProps = {
  "label": "地図の操作",
  "targetLabel": "Pocket guide",
  "targetDescription": "散策マップの校正刷り",
  "items": [
    {
      "id": "open",
      "label": "地図を開く",
      "icon": "file",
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
      "label": "経路を選択",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "川沿い",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "丘の上",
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
      "label": "現在地を表示",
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
 return <><IndexPocketContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
