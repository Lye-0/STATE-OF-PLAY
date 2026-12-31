import React, {useState} from 'react';
import SoftResourceContext, {type SoftResourceContextProps} from './SoftResourceContext';
const initial: SoftResourceContextProps = {
  "label": "素材集の操作",
  "targetLabel": "素材集",
  "targetDescription": "チームライブラリ",
  "items": [
    {
      "id": "open",
      "label": "閲覧",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "分類",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "写真",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "イラスト",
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
      "label": "お気に入りに追加",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "新着を通知",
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
      "label": "配布",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><SoftResourceContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
