import React, {useState} from 'react';
import MarkerBlockHistory, {type MarkerBlockHistoryProps} from './MarkerBlockHistory';
const initial: MarkerBlockHistoryProps = {
  "label": "公開準備",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "構成確定",
      "description": "目次の順序と各章の担当を確定。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "広報・記録"
    },
    {
      "id": "review",
      "title": "見出しを調整",
      "description": "画面幅ごとに改行位置を確認しています。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "広報"
    },
    {
      "id": "release",
      "title": "公開",
      "description": "告知ページと同時に本編を公開します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "広報・予定"
    }
  ]
};
export default function Example() {return <MarkerBlockHistory {...initial} />;}
