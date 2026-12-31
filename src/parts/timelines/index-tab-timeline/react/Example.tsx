import React, {useState} from 'react';
import IndexTabTimeline, {type IndexTabTimelineProps} from './IndexTabTimeline';
const initial: IndexTabTimelineProps = {
  "label": "議事録",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "課題を共有",
      "description": "事前アンケートの要点を読み合わせ。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "分科会・記録"
    },
    {
      "id": "review",
      "title": "方針を協議",
      "description": "試行期間をひと月延長する案を検討。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "分科会"
    },
    {
      "id": "release",
      "title": "次回までの作業",
      "description": "各担当が試行期間の費用を見積もります。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "分科会・予定"
    }
  ]
};
export default function Example() {return <IndexTabTimeline {...initial} />;}
