import React, {useState} from 'react';
import LgcTimelinesMist, {type LgcTimelinesMistProps} from './LgcTimelinesMist';
const initial: LgcTimelinesMistProps = {
  "label": "予約状況",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "申込み",
      "description": "希望の公演日を受け付けました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "二階席・記録"
    },
    {
      "id": "review",
      "title": "座席の確保",
      "description": "連番で二席ご用意しています。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "二階席"
    },
    {
      "id": "release",
      "title": "発券",
      "description": "予約番号を使って窓口でお受け取りください。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "二階席・予定"
    }
  ]
};
export default function Example() {return <LgcTimelinesMist {...initial} />;}
