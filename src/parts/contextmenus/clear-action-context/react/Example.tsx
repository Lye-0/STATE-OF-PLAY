import React, {useState} from 'react';
import ClearActionContext, {type ClearActionContextProps} from './ClearActionContext';
const initial: ClearActionContextProps = {
  "label": "週次レポートの操作",
  "targetLabel": "週次レポート",
  "targetDescription": "分析チーム",
  "items": [
    {
      "id": "open",
      "label": "表示",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "保存先",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "共有",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "個人",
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
      "label": "固定",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "通知",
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
      "label": "外部公開",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><ClearActionContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
