import React, {useState} from 'react';
import SoftStoryTimeline, {type SoftStoryTimelineProps} from './SoftStoryTimeline';
const initial: SoftStoryTimelineProps = {
  "label": "アルバム",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "選定",
      "description": "旅の写真から二十四枚を選びました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "見開き・記録"
    },
    {
      "id": "review",
      "title": "写真を配置",
      "description": "街の写真を時間の順に並べています。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "見開き"
    },
    {
      "id": "release",
      "title": "印刷",
      "description": "マット紙に試し刷りして濃度を確認。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "見開き・予定"
    }
  ]
};
export default function Example() {return <SoftStoryTimeline {...initial} />;}
