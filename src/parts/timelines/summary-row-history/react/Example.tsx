import React, {useState} from 'react';
import SummaryRowHistory, {type SummaryRowHistoryProps} from './SummaryRowHistory';
const initial: SummaryRowHistoryProps = {
  "label": "更新概要",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "下書き",
      "description": "更新内容を三項目に整理しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "第3版・記録"
    },
    {
      "id": "review",
      "title": "レビュー",
      "description": "変更点を担当者が確認しています。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "第3版"
    },
    {
      "id": "release",
      "title": "承認",
      "description": "確認後に次の版として確定します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "第3版・予定"
    }
  ]
};
export default function Example() {return <SummaryRowHistory {...initial} />;}
