import React, {useState} from 'react';
import TicketContext, {type TicketContextProps} from './TicketContext';
const initial: TicketContextProps = {
  "label": "チケットの操作",
  "targetLabel": "入場券",
  "targetDescription": "記念公演の電子チケット",
  "items": [
    {
      "id": "open",
      "label": "入場券を表示",
      "icon": "grid"
    },
    {
      "id": "copy",
      "label": "控えを作る",
      "icon": "copy"
    },
    {
      "id": "move",
      "label": "受け取り",
      "icon": "grid",
      "children": [
        {
          "id": "folder-work",
          "label": "受付",
          "icon": "folder"
        },
        {
          "id": "folder-archive",
          "label": "郵送",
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
      "label": "開演を通知",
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
      "label": "譲渡",
      "disabled": true,
      "icon": "arrow"
    }
  ]
};
export default function Example() {
 const [message,setMessage]=useState('');
 return <><TicketContext {...initial} onAction={item=>setMessage('操作要求: '+item.label)}/><p role="status">{message}</p></>;
}
