import React, {useState} from 'react';
import PetrolLabelContext, {type PetrolLabelContextProps} from './PetrolLabelContext';
const initial: PetrolLabelContextProps = {
  "label": "配線図の操作",
  "targetLabel": "STUDIO B",
  "targetDescription": "録音設備の配線図",
  "items": [
    {
      "id": "open",
      "label": "再生",
      "icon": "bolt"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "出力先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "モニター",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "ヘッドホン",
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
      "label": "モニター",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "ループ",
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
 return <><PetrolLabelContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
