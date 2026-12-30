import React, {useState} from 'react';
import CardTimeline, {type CardTimelineProps} from './CardTimeline';
const initial: CardTimelineProps = {
  "label": "撮影準備",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "ロケ地を決定",
      "description": "港に面した旧倉庫の使用許可を取得。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "撮影班・記録"
    },
    {
      "id": "review",
      "title": "機材を手配",
      "description": "広角レンズと三脚を追加しました。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "撮影班"
    },
    {
      "id": "release",
      "title": "現地集合",
      "description": "日の出の一時間前に正門で合流。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "撮影班・予定"
    }
  ]
};
export default function Example() {return <CardTimeline {...initial} />;}
