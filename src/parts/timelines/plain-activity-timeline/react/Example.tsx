import React, {useState} from 'react';
import PlainActivityTimeline, {type PlainActivityTimelineProps} from './PlainActivityTimeline';
const initial: PlainActivityTimelineProps = {
  "label": "チームの更新",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "課題を作成",
      "description": "検討事項と背景資料を共有しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "設計班・記録"
    },
    {
      "id": "review",
      "title": "担当者を変更",
      "description": "進行役を佐藤さんに変更しました。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "設計班"
    },
    {
      "id": "release",
      "title": "作業報告",
      "description": "検証結果を次の定例会で共有します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "設計班・予定"
    }
  ]
};
export default function Example() {return <PlainActivityTimeline {...initial} />;}
