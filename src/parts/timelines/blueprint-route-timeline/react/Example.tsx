import React, {useState} from 'react';
import BlueprintRouteTimeline, {type BlueprintRouteTimelineProps} from './BlueprintRouteTimeline';
const initial: BlueprintRouteTimelineProps = {
  "label": "配線工事",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "配管を設置",
      "description": "天井裏に通信ケーブル用の管を固定。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "幹線02・記録"
    },
    {
      "id": "review",
      "title": "回線を接続",
      "description": "東棟から中庭を経由して西棟へ。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "幹線02"
    },
    {
      "id": "release",
      "title": "通信試験",
      "description": "各部屋の端子で接続速度を測定します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "幹線02・予定"
    }
  ]
};
export default function Example() {return <BlueprintRouteTimeline {...initial} />;}
