import React, {useState} from 'react';
import BookRibbonTimeline, {type BookRibbonTimelineProps} from './BookRibbonTimeline';
const initial: BookRibbonTimelineProps = {
  "label": "読書記録",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "水源の村",
      "description": "地図の一番上、小さな泉から旅が始まる。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "84頁・記録"
    },
    {
      "id": "review",
      "title": "川の分岐",
      "description": "第四章の地図を手がかりに旧流路を辿る。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "84頁"
    },
    {
      "id": "release",
      "title": "海へ",
      "description": "水平線にたどり着くまでの最終章。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "84頁・予定"
    }
  ]
};
export default function Example() {return <BookRibbonTimeline {...initial} />;}
