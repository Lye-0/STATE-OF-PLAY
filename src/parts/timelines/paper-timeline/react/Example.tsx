import React, {useState} from 'react';
import PaperTimeline, {type PaperTimelineProps} from './PaperTimeline';
const initial: PaperTimelineProps = {
  "label": "書類の発送",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "封入",
      "description": "送付状と証明書を一通ずつ封入。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "郵便・記録"
    },
    {
      "id": "review",
      "title": "集荷",
      "description": "追跡番号をメールでお知らせしました。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "郵便"
    },
    {
      "id": "release",
      "title": "配達予定",
      "description": "郵便受けへ投函する予定です。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "郵便・予定"
    }
  ]
};
export default function Example() {return <PaperTimeline {...initial} />;}
