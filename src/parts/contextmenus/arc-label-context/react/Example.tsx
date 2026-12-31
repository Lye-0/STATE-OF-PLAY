import React, {useState} from 'react';
import ArcLabelContext, {type ArcLabelContextProps} from './ArcLabelContext';
const initial: ArcLabelContextProps = {
  "label": "スケッチの操作",
  "targetLabel": "Arc study",
  "targetDescription": "曲線の習作集",
  "items": [
    {
      "id": "open",
      "label": "曲線を編集",
      "icon": "pencil"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "線を変換",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "直線へ",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "ベジェ曲線へ",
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
      "label": "制御点の表示",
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
 return <><ArcLabelContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
