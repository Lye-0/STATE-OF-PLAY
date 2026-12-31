import React, {useState} from 'react';
import GrooveActionContext, {type GrooveActionContextProps} from './GrooveActionContext';
const initial: GrooveActionContextProps = {
  "label": "配列表の操作",
  "targetLabel": "KEYMAP",
  "targetDescription": "編集用キーの割り当て",
  "items": [
    {
      "id": "open",
      "label": "配列を開く",
      "icon": "command",
      "shortcut": "Enter"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy",
      "shortcut": "Ctrl D"
    },
    {
      "id": "move",
      "label": "切替",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "編集用",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "録音用",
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
      "label": "キー表示",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "同期",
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
 return <><GrooveActionContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
