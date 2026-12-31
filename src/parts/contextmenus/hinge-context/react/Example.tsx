import React, {useState} from 'react';
import HingeContext, {type HingeContextProps} from './HingeContext';
const initial: HingeContextProps = {
  "label": "断面図の操作",
  "targetLabel": "Section A",
  "targetDescription": "扉の金具の断面図",
  "items": [
    {
      "id": "open",
      "label": "開く",
      "icon": "grid"
    },
    {
      "id": "copy",
      "label": "図を複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "移動先",
      "icon": "folder",
      "children": [
        {
          "id": "folder-work",
          "label": "作業フォルダー",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "アーカイブ",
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
      "label": "ピン留め",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "更新を通知",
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
 return <><HingeContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
