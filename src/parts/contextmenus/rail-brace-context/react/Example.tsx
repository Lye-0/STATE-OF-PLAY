import React, {useState} from 'react';
import RailBraceContext, {type RailBraceContextProps} from './RailBraceContext';
const initial: RailBraceContextProps = {
  "label": "階層図の操作",
  "targetLabel": "Site map",
  "targetDescription": "サイトの階層図",
  "items": [
    {
      "id": "open",
      "label": "サイトを開く",
      "icon": "home"
    },
    {
      "id": "copy",
      "label": "階層を複製",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "移動",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "ルート",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "下書き",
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
      "label": "子を表示",
      "kind": "checkbox",
      "checked": true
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
 return <><RailBraceContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
