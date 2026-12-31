import React, {useState} from 'react';
import StitchedHistoryTimeline, {type StitchedHistoryTimelineProps} from './StitchedHistoryTimeline';
const initial: StitchedHistoryTimelineProps = {
  "label": "仕立て",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "採寸",
      "description": "袖丈と首回りを測りました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "アトリエ・記録"
    },
    {
      "id": "review",
      "title": "仮縫い",
      "description": "肩のラインに合わせて袖の長さを調整。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "アトリエ"
    },
    {
      "id": "release",
      "title": "納品",
      "description": "最終調整の後に店頭でお渡しします。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "アトリエ・予定"
    }
  ]
};
export default function Example() {return <StitchedHistoryTimeline {...initial} />;}
