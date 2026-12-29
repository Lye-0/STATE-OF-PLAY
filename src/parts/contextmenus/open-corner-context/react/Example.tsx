import React, {useState} from 'react';
import OpenCornerContext, {type OpenCornerContextProps} from './OpenCornerContext';
const initial: OpenCornerContextProps = {
  "label": "構図案の操作",
  "targetLabel": "Frame 16",
  "targetDescription": "画角と構図の検討",
  "items": [
    {
      "id": "open",
      "label": "構図を確認",
      "icon": "search"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "画角を変更",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "広角",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "標準",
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
      "label": "水平線を表示",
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
 return <><OpenCornerContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
