import React, {useState} from 'react';
import LedgerEventTimeline, {type LedgerEventTimelineProps} from './LedgerEventTimeline';
const initial: LedgerEventTimelineProps = {
  "label": "入出金",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "注文確定",
      "description": "注文書に記載された数量を確認しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "経理・記録"
    },
    {
      "id": "review",
      "title": "入金を照合",
      "description": "振込名義と注文番号を確認しています。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "経理"
    },
    {
      "id": "release",
      "title": "領収書発行",
      "description": "入金確認後にダウンロードできるようになります。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "経理・予定"
    }
  ]
};
export default function Example() {return <LedgerEventTimeline {...initial} />;}
