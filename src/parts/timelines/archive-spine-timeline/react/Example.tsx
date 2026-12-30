import React, {useState} from 'react';
import ArchiveSpineTimeline, {type ArchiveSpineTimelineProps} from './ArchiveSpineTimeline';
const initial: ArchiveSpineTimelineProps = {
  "label": "写真の整理",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "ネガを受領",
      "description": "封筒ごとに仮の整理番号を付与。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "資料室・記録"
    },
    {
      "id": "review",
      "title": "年代を照合",
      "description": "裏面の消印と撮影場所を確認中。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "資料室"
    },
    {
      "id": "release",
      "title": "台帳へ登録",
      "description": "撮影日順に並べて検索用の索引を作成。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "資料室・予定"
    }
  ]
};
export default function Example() {return <ArchiveSpineTimeline {...initial} />;}
