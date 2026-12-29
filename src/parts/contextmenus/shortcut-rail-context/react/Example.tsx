import React, {useState} from 'react';
import ShortcutRailContext, {type ShortcutRailContextProps} from './ShortcutRailContext';
const initial: ShortcutRailContextProps = {
  "label": "見積書の操作",
  "targetLabel": "見積書",
  "targetDescription": "営業管理",
  "items": [
    {
      "id": "open",
      "label": "確認",
      "icon": "file",
      "shortcut": "Enter"
    },
    {
      "id": "copy",
      "label": "控えを作成",
      "icon": "copy",
      "shortcut": "Ctrl D"
    },
    {
      "id": "move",
      "label": "送付先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "取引先",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "社内",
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
      "label": "送付済み",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "期限を通知",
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
      "label": "発注",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><ShortcutRailContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
