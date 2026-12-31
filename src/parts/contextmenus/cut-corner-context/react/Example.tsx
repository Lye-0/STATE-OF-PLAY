import React, {useState} from 'react';
import CutCornerContext, {type CutCornerContextProps} from './CutCornerContext';
const initial: CutCornerContextProps = {
  "label": "図面の操作",
  "targetLabel": "AX–06",
  "targetDescription": "外装パネルの加工図",
  "items": [
    {
      "id": "open",
      "label": "加工図を開く",
      "icon": "grid"
    },
    {
      "id": "copy",
      "label": "図を複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "出力先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "工房",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "本社",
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
      "label": "寸法線を表示",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "原点を固定",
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
      "label": "工場に送信",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><CutCornerContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
