import React, {useState} from 'react';
import BlueprintFileContext, {type BlueprintFileContextProps} from './BlueprintFileContext';
const initial: BlueprintFileContextProps = {
  "label": "製図ツール",
  "targetLabel": "Axis 04",
  "targetDescription": "立体図と寸法線",
  "items": [
    {
      "id": "open",
      "label": "図面を開く",
      "icon": "grid"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "移動",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "平面図",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "立面図",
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
      "label": "寸法",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "補助線",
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
      "label": "原寸で出力",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><BlueprintFileContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
