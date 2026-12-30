import React, {useState} from 'react';
import LedgerTimeline, {type LedgerTimelineProps} from './LedgerTimeline';
const initial: LedgerTimelineProps = {
  "label": "仕入帳",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "見積り",
      "description": "必要な分量を二社に照会。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "染色室・記録"
    },
    {
      "id": "review",
      "title": "発注",
      "description": "藍の染料と麻糸を追加で注文。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "染色室"
    },
    {
      "id": "release",
      "title": "入荷",
      "description": "納品時に染料の色番を照合します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "染色室・予定"
    }
  ]
};
export default function Example() {return <LedgerTimeline {...initial} />;}
