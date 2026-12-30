import React, {useState} from 'react';
import CompactTimeline, {type CompactTimelineProps} from './CompactTimeline';
const initial: CompactTimelineProps = {
  "label": "配信の記録",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "音声テスト",
      "description": "会場と配信先で音量を確認しました。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "第1会場・記録"
    },
    {
      "id": "review",
      "title": "本編を配信",
      "description": "字幕は画面下の設定から切り替えられます。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "第1会場"
    },
    {
      "id": "release",
      "title": "質疑応答",
      "description": "チャットに届いた質問から順に回答します。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "第1会場・予定"
    }
  ]
};
export default function Example() {return <CompactTimeline {...initial} />;}
