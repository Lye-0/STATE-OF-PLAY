import React, {useState} from 'react';
import SwitchyardTimeline, {type SwitchyardTimelineProps} from './SwitchyardTimeline';
const initial: SwitchyardTimelineProps = {
  "label": "貨物輸送",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "積込",
      "description": "荷札と積載量の確認を完了。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "操車場・記録"
    },
    {
      "id": "review",
      "title": "列車を連結",
      "description": "行先別に貨車を組み替えています。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "操車場"
    },
    {
      "id": "release",
      "title": "出発",
      "description": "信号を確認して本線に入ります。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "操車場・予定"
    }
  ]
};
export default function Example() {return <SwitchyardTimeline {...initial} />;}
