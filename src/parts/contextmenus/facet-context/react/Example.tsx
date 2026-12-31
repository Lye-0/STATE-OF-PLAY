import React, {useState} from 'react';
import FacetContext, {type FacetContextProps} from './FacetContext';
const initial: FacetContextProps = {
  "label": "撮影記録の操作",
  "targetLabel": "Optics",
  "targetDescription": "レンズの試写記録",
  "items": [
    {
      "id": "open",
      "label": "プレビュー",
      "icon": "search"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "現像設定",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "モノクロ",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "カラー",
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
      "label": "レンズ補正",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "位置情報",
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
      "label": "書き出し",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><FacetContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
