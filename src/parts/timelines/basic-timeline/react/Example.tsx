import React, {useState} from 'react';
import BasicTimeline, {type BasicTimelineProps} from './BasicTimeline';
const initial: BasicTimelineProps = {
  "label": "配送状況",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "注文受付",
      "description": "商品を一点確保しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "横浜・記録"
    },
    {
      "id": "review",
      "title": "発送済み",
      "description": "出荷元の倉庫を出発しました。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "横浜"
    },
    {
      "id": "release",
      "title": "お届け",
      "description": "ご指定の住所へ午前中にお届けします。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "横浜・予定"
    }
  ]
};
export default function Example() {return <BasicTimeline {...initial} />;}
