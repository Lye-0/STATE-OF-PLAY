import React, {useState} from 'react';
import LedgerToolsContext, {type LedgerToolsContextProps} from './LedgerToolsContext';
const initial: LedgerToolsContextProps = {
  "label": "台帳の操作",
  "targetLabel": "棚卸台帳",
  "targetDescription": "工房の備品リスト",
  "items": [
    {
      "id": "open",
      "label": "台帳を編集",
      "icon": "pencil"
    },
    {
      "id": "copy",
      "label": "前月を複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "保管場所",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "倉庫",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "工房",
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
      "label": "棚卸済み",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "不足を通知",
      "kind": "checkbox"
    },
    {
      "id": "sep-b",
      "label": "",
      "kind": "separator"
    },
    {
      "id": "delete",
      "label": "台帳を削除",
      "icon": "trash",
      "danger": true
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><LedgerToolsContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
