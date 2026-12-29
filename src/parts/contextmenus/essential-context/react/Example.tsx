import React, {useState} from 'react';
import EssentialContext, {type EssentialContextProps} from './EssentialContext';
const initial: EssentialContextProps = {
  "label": "メモを整理",
  "targetLabel": "議事メモ",
  "targetDescription": "デザイン定例会",
  "items": [
    {
      "id": "open",
      "label": "編集",
      "icon": "file",
      "shortcut": "Enter"
    },
    {
      "id": "copy",
      "label": "ノートを複製",
      "icon": "copy",
      "shortcut": "Ctrl D"
    },
    {
      "id": "move",
      "label": "移動",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "個人用",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "チーム用",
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
      "label": "固定",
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
 return <><EssentialContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
