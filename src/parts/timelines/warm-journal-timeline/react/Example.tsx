import React, {useState} from 'react';
import WarmJournalTimeline, {type WarmJournalTimelineProps} from './WarmJournalTimeline';
const initial: WarmJournalTimelineProps = {
  "label": "焙煎日誌",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "生豆を選別",
      "description": "粒の大きさをそろえて釜に投入。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "ブラジル・記録"
    },
    {
      "id": "review",
      "title": "中煎り",
      "description": "ナッツのような香りが立ち始める。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "ブラジル"
    },
    {
      "id": "release",
      "title": "試飲",
      "description": "冷却後に少量を挽いて香りを確かめる。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "ブラジル・予定"
    }
  ]
};
export default function Example() {return <WarmJournalTimeline {...initial} />;}
