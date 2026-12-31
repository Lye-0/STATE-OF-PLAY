import React, {useState} from 'react';
import FileJacketContext, {type FileJacketContextProps} from './FileJacketContext';
const initial: FileJacketContextProps = {
  "label": "原稿の操作",
  "targetLabel": "Spring issue",
  "targetDescription": "春号の編集ファイル",
  "items": [
    {
      "id": "open",
      "label": "誌面を開く",
      "icon": "pencil"
    },
    {
      "id": "copy",
      "label": "別版を作る",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "掲載号",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "春号",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "夏号",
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
      "label": "注釈を表示",
      "kind": "checkbox",
      "checked": true
    },
    {
      "id": "notify",
      "label": "校正を通知",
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
 return <><FileJacketContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
