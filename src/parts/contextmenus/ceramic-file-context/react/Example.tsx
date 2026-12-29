import React, {useState} from 'react';
import CeramicFileContext, {type CeramicFileContextProps} from './CeramicFileContext';
const initial: CeramicFileContextProps = {
  "label": "焼成記録の操作",
  "targetLabel": "Kiln 07",
  "targetDescription": "釉薬の試験記録",
  "items": [
    {
      "id": "open",
      "label": "記録を開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "釉薬の種類",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "透明釉",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "灰釉",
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
      "label": "見本に固定",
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
 return <><CeramicFileContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
