import React, {useState} from 'react';
import DocumentTimeline, {type DocumentTimelineProps} from './DocumentTimeline';
const initial: DocumentTimelineProps = {
  "label": "回覧文書",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "起案",
      "description": "申請者が見積書を添付しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "総務・記録"
    },
    {
      "id": "review",
      "title": "部門承認",
      "description": "購入申請の金額と納期を確認中。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "総務"
    },
    {
      "id": "release",
      "title": "配布",
      "description": "承認済みの文書を関係部署へ共有します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "総務・予定"
    }
  ]
};
export default function Example() {return <DocumentTimeline {...initial} />;}
