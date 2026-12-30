import React, {useState} from 'react';
import MarginIndexHistory, {type MarginIndexHistoryProps} from './MarginIndexHistory';
const initial: MarginIndexHistoryProps = {
  "label": "校正履歴",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "素読み",
      "description": "固有名詞の表記ゆれを修正。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "二校・記録"
    },
    {
      "id": "review",
      "title": "赤字照合",
      "description": "図表の参照先を本文と突き合わせる。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "二校"
    },
    {
      "id": "release",
      "title": "責了",
      "description": "著者の最終確認後に印刷所へ渡す。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "二校・予定"
    }
  ]
};
export default function Example() {return <MarginIndexHistory {...initial} />;}
