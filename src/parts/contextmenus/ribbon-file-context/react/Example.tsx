import React, {useState} from 'react';
import RibbonFileContext, {type RibbonFileContextProps} from './RibbonFileContext';
const initial: RibbonFileContextProps = {
  "label": "色見本の操作",
  "targetLabel": "Silk series",
  "targetDescription": "織り見本の色指定",
  "items": [
    {
      "id": "open",
      "label": "見本を開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複写",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "織り方",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "平織り",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "綾織り",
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
      "label": "色を固定",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "番号表示",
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
 return <><RibbonFileContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
