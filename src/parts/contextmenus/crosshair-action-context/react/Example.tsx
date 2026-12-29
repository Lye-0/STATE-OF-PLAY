import React, {useState} from 'react';
import CrosshairActionContext, {type CrosshairActionContextProps} from './CrosshairActionContext';
const initial: CrosshairActionContextProps = {
  "label": "組版見本の操作",
  "targetLabel": "Type test",
  "targetDescription": "見出し書体の比較",
  "items": [
    {
      "id": "open",
      "label": "試し組み",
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
      "label": "書体を比較",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "明朝体",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "ゴシック体",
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
      "label": "字間を固定",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "基準線",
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
      "label": "公開",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><CrosshairActionContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
