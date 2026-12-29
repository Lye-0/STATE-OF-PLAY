import React, {useState} from 'react';
import FoldingDossierContext, {type FoldingDossierContextProps} from './FoldingDossierContext';
const initial: FoldingDossierContextProps = {
  "label": "資料の操作",
  "targetLabel": "Dossier 04",
  "targetDescription": "調査資料の保管記録",
  "items": [
    {
      "id": "open",
      "label": "閲覧",
      "icon": "file"
    },
    {
      "id": "copy",
      "label": "複写",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "分類",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "調査中",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "保管庫",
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
      "label": "出典を固定",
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
      "label": "廃棄",
      "icon": "trash",
      "danger": true
    },
    {
      "id": "share",
      "label": "外部へ送付",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><FoldingDossierContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
