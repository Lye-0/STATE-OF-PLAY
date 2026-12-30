import React, {useState} from 'react';
import ActivityTimeline, {type ActivityTimelineProps} from './ActivityTimeline';
const initial: ActivityTimelineProps = {
  "label": "共同編集",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "招待を送信",
      "description": "参加用リンクを共同執筆者の二人に送りました。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "編集部・記録"
    },
    {
      "id": "review",
      "title": "原稿にコメント",
      "description": "第二段落に出典を追記。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "編集部"
    },
    {
      "id": "release",
      "title": "校正を依頼",
      "description": "誤記の修正後に編集長へ回覧します。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "編集部・予定"
    }
  ]
};
export default function Example() {return <ActivityTimeline {...initial} />;}
