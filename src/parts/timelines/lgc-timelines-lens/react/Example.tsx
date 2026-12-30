import React, {useState} from 'react';
import LgcTimelinesLens, {type LgcTimelinesLensProps} from './LgcTimelinesLens';
const initial: LgcTimelinesLensProps = {
  "label": "録音日誌",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "マイクを設置",
      "description": "舞台と客席に一本ずつ設置。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "音響室・記録"
    },
    {
      "id": "review",
      "title": "残響を収録",
      "description": "大ホールの中央で響きの長さを測定。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "音響室"
    },
    {
      "id": "release",
      "title": "音源を整理",
      "description": "収録場所ごとに音源を分けて保管。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "音響室・予定"
    }
  ]
};
export default function Example() {return <LgcTimelinesLens {...initial} />;}
