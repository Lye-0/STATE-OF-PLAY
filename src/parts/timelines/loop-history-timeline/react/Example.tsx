import React, {useState} from 'react';
import LoopHistoryTimeline, {type LoopHistoryTimelineProps} from './LoopHistoryTimeline';
const initial: LoopHistoryTimelineProps = {
  "label": "周回記録",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "第一区間",
      "description": "川沿いの平坦な区間を通過。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "残り9km・記録"
    },
    {
      "id": "review",
      "title": "山岳区間",
      "description": "標高差320mの登りに入りました。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "残り9km"
    },
    {
      "id": "release",
      "title": "ゴール",
      "description": "最終周回は競技場のトラックへ。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "残り9km・予定"
    }
  ]
};
export default function Example() {return <LoopHistoryTimeline {...initial} />;}
