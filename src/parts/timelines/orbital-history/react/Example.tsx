import React, {useState} from 'react';
import OrbitalHistory, {type OrbitalHistoryProps} from './OrbitalHistory';
const initial: OrbitalHistoryProps = {
  "label": "衛星通信",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "捕捉",
      "description": "衛星からのビーコンを検出。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "第3局・記録"
    },
    {
      "id": "review",
      "title": "信号を受信",
      "description": "地上局と観測機の間で画像を転送。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "第3局"
    },
    {
      "id": "release",
      "title": "伝送終了",
      "description": "通信可能範囲を離れる前に整合性を確認。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "第3局・予定"
    }
  ]
};
export default function Example() {return <OrbitalHistory {...initial} />;}
