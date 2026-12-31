import React, {useState} from 'react';
import FoldedLabelContext, {type FoldedLabelContextProps} from './FoldedLabelContext';
const initial: FoldedLabelContextProps = {
  "label": "入稿用紙の操作",
  "targetLabel": "Edition 12",
  "targetDescription": "作品ラベルの入稿用紙",
  "items": [
    {
      "id": "open",
      "label": "校正する",
      "icon": "pencil"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "サイズ",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "A6",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "A7",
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
      "label": "価格を表示",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "連番",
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
  ],
  "hierarchyPreview": true
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><FoldedLabelContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
