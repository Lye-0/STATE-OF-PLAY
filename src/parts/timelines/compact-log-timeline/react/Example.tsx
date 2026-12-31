import React, {useState} from 'react';
import CompactLogTimeline, {type CompactLogTimelineProps} from './CompactLogTimeline';
const initial: CompactLogTimelineProps = {
  "label": "アクセス履歴",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "サインイン",
      "description": "パスキーで本人確認が完了しました。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "東京・記録"
    },
    {
      "id": "review",
      "title": "端末を確認",
      "description": "登録した端末からの接続です。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "東京"
    },
    {
      "id": "release",
      "title": "鍵を更新",
      "description": "次回のアクセスから新しい鍵を使用します。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "東京・予定"
    }
  ]
};
export default function Example() {return <CompactLogTimeline {...initial} />;}
