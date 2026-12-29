import React, {useState} from 'react';
import StitchedFileContext, {type StitchedFileContextProps} from './StitchedFileContext';
const initial: StitchedFileContextProps = {
  "label": "作業記録の操作",
  "targetLabel": "Field journal",
  "targetDescription": "手製本の作業記録",
  "items": [
    {
      "id": "open",
      "label": "開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "控えを作る",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "用紙",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "上質紙",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "再生紙",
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
      "label": "見開き",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "版を固定",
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
 return <><StitchedFileContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
