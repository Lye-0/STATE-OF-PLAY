import React, {useState} from 'react';
import BookplateToolsContext, {type BookplateToolsContextProps} from './BookplateToolsContext';
const initial: BookplateToolsContextProps = {
  "label": "目録の操作",
  "targetLabel": "Ex Libris",
  "targetDescription": "私家版の蔵書目録",
  "items": [
    {
      "id": "open",
      "label": "本を開く",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "書誌を複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "書架へ",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "閲覧室",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "収蔵庫",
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
      "label": "蔵書に固定",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "貸出を通知",
      "kind": "checkbox"
    },
    {
      "id": "sep-b",
      "label": "",
      "kind": "separator"
    },
    {
      "id": "delete",
      "label": "除籍",
      "icon": "trash",
      "danger": true
    },
    {
      "id": "share",
      "label": "貸出申請",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><BookplateToolsContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
