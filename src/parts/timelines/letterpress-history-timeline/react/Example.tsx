import React, {useState} from 'react';
import LetterpressHistoryTimeline, {type LetterpressHistoryTimelineProps} from './LetterpressHistoryTimeline';
const initial: LetterpressHistoryTimelineProps = {
  "label": "活版印刷",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "文選",
      "description": "原稿に沿って活字を拾い終える。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "初版・記録"
    },
    {
      "id": "review",
      "title": "組版",
      "description": "見出しの字間を鉛の薄板で調整。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "初版"
    },
    {
      "id": "release",
      "title": "本刷り",
      "description": "試し刷りを確認後、百部を印刷。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "初版・予定"
    }
  ]
};
export default function Example() {return <LetterpressHistoryTimeline {...initial} />;}
