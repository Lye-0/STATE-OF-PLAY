import React, {useState} from 'react';
import ThinStepContext, {type ThinStepContextProps} from './ThinStepContext';
const initial: ThinStepContextProps = {
  "label": "立面図の操作",
  "targetLabel": "Elevation",
  "targetDescription": "会場の立面図",
  "items": [
    {
      "id": "open",
      "label": "図を開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "表示階",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "地上階",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "地下階",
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
      "label": "寸法表示",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "断面を固定",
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
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><ThinStepContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
