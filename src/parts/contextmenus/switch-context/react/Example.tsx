import React, {useState} from 'react';
import SwitchContext, {type SwitchContextProps} from './SwitchContext';
const initial: SwitchContextProps = {
  "label": "ログの操作",
  "targetLabel": "更新ログ",
  "targetDescription": "公開ページの変更履歴",
  "items": [
    {
      "id": "open",
      "label": "ログを表示",
      "icon": "clock"
    },
    {
      "id": "copy",
      "label": "複写",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "期間",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "今週",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "今月",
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
      "label": "ピン留め",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "変更を通知",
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
 return <><SwitchContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
