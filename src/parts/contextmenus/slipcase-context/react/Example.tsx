import React, {useState} from 'react';
import SlipcaseContext, {type SlipcaseContextProps} from './SlipcaseContext';
const initial: SlipcaseContextProps = {
  "label": "作品集の操作",
  "targetLabel": "Portfolio",
  "targetDescription": "作品集の見本版",
  "items": [
    {
      "id": "open",
      "label": "鑑賞する",
      "icon": "search"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "収録先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "作品集",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "展示用",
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
      "label": "表紙を固定",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "ページ番号",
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
 return <><SlipcaseContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
