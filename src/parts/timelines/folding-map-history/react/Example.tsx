import React, {useState} from 'react';
import FoldingMapHistory, {type FoldingMapHistoryProps} from './FoldingMapHistory';
const initial: FoldingMapHistoryProps = {
  "label": "街歩き",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "石橋",
      "description": "橋のたもとの案内板を出発。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "徒歩8分・記録"
    },
    {
      "id": "review",
      "title": "市場広場",
      "description": "時計塔の足元で左に曲がる。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "徒歩8分"
    },
    {
      "id": "release",
      "title": "旧運河",
      "description": "水門の跡から舟着き場へ向かう。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "徒歩8分・予定"
    }
  ]
};
export default function Example() {return <FoldingMapHistory {...initial} />;}
