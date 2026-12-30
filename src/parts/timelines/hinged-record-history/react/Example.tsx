import React, {useState} from 'react';
import HingedRecordHistory, {type HingedRecordHistoryProps} from './HingedRecordHistory';
const initial: HingedRecordHistoryProps = {
  "label": "家具製作",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "木取り",
      "description": "木目の向きを確認して板を切り分ける。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "作業台3・記録"
    },
    {
      "id": "review",
      "title": "仮組み",
      "description": "引き出しと枠の隙間を合わせる。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "作業台3"
    },
    {
      "id": "release",
      "title": "仕上げ",
      "description": "木肌を磨き、薄くオイルを塗ります。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "作業台3・予定"
    }
  ]
};
export default function Example() {return <HingedRecordHistory {...initial} />;}
