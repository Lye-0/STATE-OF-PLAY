import React, {useState} from 'react';
import DoubleSillContext, {type DoubleSillContextProps} from './DoubleSillContext';
const initial: DoubleSillContextProps = {
  "label": "企画書の操作",
  "targetLabel": "Diptych",
  "targetDescription": "二枚組の展示計画",
  "items": [
    {
      "id": "open",
      "label": "左を開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "左を複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "展示位置",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "正面壁",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "側壁",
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
      "label": "対で選択",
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
 return <><DoubleSillContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
