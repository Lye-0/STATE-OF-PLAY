import React, {useState} from 'react';
import OpenPlinthTimeline, {type OpenPlinthTimelineProps} from './OpenPlinthTimeline';
const initial: OpenPlinthTimelineProps = {
  "label": "彫刻展",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "搬入",
      "description": "木箱を開梱し、作品の状態を確認。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "彫刻棟・記録"
    },
    {
      "id": "review",
      "title": "台座を設置",
      "description": "入り口から作品の横顔が見える向きに。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "彫刻棟"
    },
    {
      "id": "release",
      "title": "照明合わせ",
      "description": "影が通路に落ちないよう角度を決めます。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "彫刻棟・予定"
    }
  ]
};
export default function Example() {return <OpenPlinthTimeline {...initial} />;}
