import React, {useState} from 'react';
import PulseHistory, {type PulseHistoryProps} from './PulseHistory';
const initial: PulseHistoryProps = {
  "label": "稼働状況",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "検知",
      "description": "一部の拠点で接続の遅延を検知。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "東拠点・記録"
    },
    {
      "id": "review",
      "title": "復旧作業",
      "description": "予備回線へ順に切り替えています。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "東拠点"
    },
    {
      "id": "release",
      "title": "経過観察",
      "description": "切替後の応答時間を三十分監視します。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "東拠点・予定"
    }
  ]
};
export default function Example() {return <PulseHistory {...initial} />;}
