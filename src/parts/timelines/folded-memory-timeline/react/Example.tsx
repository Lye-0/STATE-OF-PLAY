import React, {useState} from 'react';
import FoldedMemoryTimeline, {type FoldedMemoryTimelineProps} from './FoldedMemoryTimeline';
const initial: FoldedMemoryTimelineProps = {
  "label": "旅の記録",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "峠を越える",
      "description": "林道を抜けて旧道の分岐へ。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "北岸・記録"
    },
    {
      "id": "review",
      "title": "湖のほとり",
      "description": "林の中に残る古い道標を探す。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "北岸"
    },
    {
      "id": "release",
      "title": "谷へ下る",
      "description": "川沿いの遊歩道を通って宿へ向かう。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "北岸・予定"
    }
  ]
};
export default function Example() {return <FoldedMemoryTimeline {...initial} />;}
