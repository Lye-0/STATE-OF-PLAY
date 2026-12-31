import React, {useState} from 'react';
import MarginNoteTimeline, {type MarginNoteTimelineProps} from './MarginNoteTimeline';
const initial: MarginNoteTimelineProps = {
  "label": "制作ノート",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "下描き",
      "description": "木炭で画面の重心を決める。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "試作紙・記録"
    },
    {
      "id": "review",
      "title": "顔料を試す",
      "description": "明るい下地に群青を重ねて比較。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "試作紙"
    },
    {
      "id": "release",
      "title": "清書",
      "description": "乾燥後の発色を見て本紙に移します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "試作紙・予定"
    }
  ]
};
export default function Example() {return <MarginNoteTimeline {...initial} />;}
