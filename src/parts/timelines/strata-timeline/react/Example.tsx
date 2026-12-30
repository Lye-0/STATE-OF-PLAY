import React, {useState} from 'react';
import StrataTimeline, {type StrataTimelineProps} from './StrataTimeline';
const initial: StrataTimelineProps = {
  "label": "地質調査",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "掘削",
      "description": "試料を一メートルずつ採取。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "深度8m・記録"
    },
    {
      "id": "review",
      "title": "地層を記録",
      "description": "火山灰層の厚さを測っています。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "深度8m"
    },
    {
      "id": "release",
      "title": "分析",
      "description": "粒の大きさと組成を比較します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "深度8m・予定"
    }
  ]
};
export default function Example() {return <StrataTimeline {...initial} />;}
