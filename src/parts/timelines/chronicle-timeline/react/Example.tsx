import React, {useState} from 'react';
import ChronicleTimeline, {type ChronicleTimelineProps} from './ChronicleTimeline';
const initial: ChronicleTimelineProps = {
  "label": "町の記憶",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "旧駅舎を公開",
      "description": "待合室の復元を終え、一般公開を開始。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "郷土館・記録"
    },
    {
      "id": "review",
      "title": "港の聞き書き",
      "description": "島を結んだ連絡船の記録を集めています。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "郷土館"
    },
    {
      "id": "release",
      "title": "展覧会を開催",
      "description": "切符や当時の時刻表を駅舎で紹介。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "郷土館・予定"
    }
  ]
};
export default function Example() {return <ChronicleTimeline {...initial} />;}
