import React, {useState} from 'react';
import ClearProcessTimeline, {type ClearProcessTimelineProps} from './ClearProcessTimeline';
const initial: ClearProcessTimelineProps = {
  "label": "申請手続き",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "受付",
      "description": "申請番号を発行しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "審査担当・記録"
    },
    {
      "id": "review",
      "title": "内容確認",
      "description": "添付書類の照合を行っています。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "審査担当"
    },
    {
      "id": "release",
      "title": "結果通知",
      "description": "登録されたメールアドレスに結果を送ります。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "審査担当・予定"
    }
  ]
};
export default function Example() {return <ClearProcessTimeline {...initial} />;}
