import React, {useState} from 'react';
import RecessedRecordTimeline, {type RecessedRecordTimelineProps} from './RecessedRecordTimeline';
const initial: RecessedRecordTimelineProps = {
  "label": "収蔵品の修復",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "状態を撮影",
      "description": "側面の細かな傷を拡大して記録。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "保存室・記録"
    },
    {
      "id": "review",
      "title": "洗浄",
      "description": "表面のほこりを柔らかな刷毛で落とす。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "保存室"
    },
    {
      "id": "release",
      "title": "保存処置",
      "description": "湿度を調整した保管箱に戻します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "保存室・予定"
    }
  ]
};
export default function Example() {return <RecessedRecordTimeline {...initial} />;}
