import React, {useState} from 'react';
import RailwayLogTimeline, {type RailwayLogTimelineProps} from './RailwayLogTimeline';
const initial: RailwayLogTimelineProps = {
  "label": "運行案内",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "港中央を出発",
      "description": "定刻に始発駅を出ました。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "2番線・記録"
    },
    {
      "id": "review",
      "title": "青葉台に停車",
      "description": "快速列車の通過を待って発車します。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "2番線"
    },
    {
      "id": "release",
      "title": "北町に到着",
      "description": "地下鉄へは中央改札が便利です。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "2番線・予定"
    }
  ]
};
export default function Example() {return <RailwayLogTimeline {...initial} />;}
